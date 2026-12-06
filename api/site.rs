use reqwest::Client;
use serde_json::{Value, json};
use vercel_runtime::{Body, Error, Request, Response, StatusCode, run, service_fn};

const DISCORD_ID: &str = "1429093326505640016";
const ENHANCED_ART: &str = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgMzYwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjOGI1Y2Y2Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMGVhNWU5Ii8+PC9saW5lYXJHcmFkaWVudD48cmFkaWFsR3JhZGllbnQgaWQ9InIiPjxzdG9wIHN0b3AtY29sb3I9IiNhNzhiZmEiIHN0b3Atb3BhY2l0eT0iLjQ1Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMGIwZDE0IiBzdG9wLW9wYWNpdHk9IjAiLz48L3JhZGlhbEdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNjQwIiBoZWlnaHQ9IjM2MCIgZmlsbD0iIzBiMGQxNCIvPjxjaXJjbGUgY3g9IjUyMCIgY3k9IjcwIiByPSIyNjAiIGZpbGw9InVybCgjcikiLz48ZyBmaWxsPSJub25lIiBzdHJva2U9InVybCgjZykiIHN0cm9rZS13aWR0aD0iMiIgb3BhY2l0eT0iLjM1Ij48cGF0aCBkPSJNMCAyNjBMNjQwIDBNMCAzMjBMNjQwIDYwTTAgMzYwTDY0MCAxMDAiLz48cGF0aCBkPSJNNDIwIDBWMzYwTTQ4MCAwVjM2ME01NDAgMFYzNjBNNjAwIDBWMzYwIi8+PC9nPjxyZWN0IHg9IjU2IiB5PSI2NCIgd2lkdGg9IjExMiIgaGVpZ2h0PSIxMTIiIHJ4PSIzMCIgZmlsbD0idXJsKCNnKSIvPjxwYXRoIGQ9Ik0xMzIgODhIOTFWMTUySDEzMk05MSAxMjBIMTI1IiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMTEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjx0ZXh0IHg9IjU2IiB5PSIyMzIiIGZpbGw9IiNmZmYiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmb250LXNpemU9IjQzIiBmb250LXdlaWdodD0iNzAwIiBsZXR0ZXItc3BhY2luZz0iOCI+RU5IQU5DRUQ8L3RleHQ+PHRleHQgeD0iNTkiIHk9IjI3MCIgZmlsbD0iI2I3YjljYyIgZm9udC1mYW1pbHk9IkFyaWFsLHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTYiIGxldHRlci1zcGFjaW5nPSI0Ij5ERVZFTE9QRVIgV09SS1NQQUNFPC90ZXh0PjxjaXJjbGUgY3g9IjU3MCIgY3k9IjI5MiIgcj0iNSIgZmlsbD0iIzhjZThiZCIvPjxjaXJjbGUgY3g9IjU5MiIgY3k9IjI5MiIgcj0iNSIgZmlsbD0iIzhjZThiZCIgb3BhY2l0eT0iLjUiLz48Y2lyY2xlIGN4PSI2MTQiIGN5PSIyOTIiIHI9IjUiIGZpbGw9IiM4Y2U4YmQiIG9wYWNpdHk9Ii4yNSIvPjwvc3ZnPg==";

#[tokio::main]
async fn main() -> Result<(), Error> {
    run(service_fn(handler)).await
}

async fn handler(_request: Request) -> Result<Response<Body>, Error> {
    let presence = fetch_presence().await;
    let data = presence.get("data").filter(|_| presence.get("success").and_then(Value::as_bool) == Some(true));
    let user = data.and_then(|value| value.get("discord_user"));
    let display_name = user
        .and_then(|value| value.get("global_name").and_then(Value::as_str))
        .or_else(|| user.and_then(|value| value.get("username").and_then(Value::as_str)))
        .unwrap_or("nyx.");
    let avatar_url = avatar_url(user).unwrap_or_else(|| "https://github.com/dontcare-dev.png?size=256".to_string());
    let status = data
        .and_then(|value| value.get("discord_status").and_then(Value::as_str))
        .unwrap_or("unavailable");
    let status_class = match status {
        "online" => "online",
        "idle" => "idle",
        "dnd" => "dnd",
        _ => "offline",
    };
    let status_label = match status {
        "online" => "Online",
        "idle" => "Idle",
        "dnd" => "Do not disturb",
        "offline" => "Offline",
        _ => "Presence unavailable",
    };

    let mut html = String::with_capacity(14_000);
    html.push_str(HTML_HEAD);
    html.push_str("<main class=\"page\">");
    html.push_str("<nav class=\"nav glass\"><a class=\"wordmark\" href=\"#top\"><span class=\"mark\">n.</span><span>nyx<span class=\"muted\">/</span></span></a><div class=\"nav-links\"><a href=\"#about\">About</a><a href=\"#projects\">Projects</a><a href=\"#contact\">Contact</a></div><a class=\"nav-cta\" href=\"https://github.com/dontcare-dev\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub <span>↗</span></a></nav>");

    html.push_str("<section class=\"hero\" id=\"top\"><div class=\"hero-copy\"><div class=\"eyebrow\"><span class=\"pulse\"></span> Independent developer <span class=\"eyebrow-sep\">/</span> building things</div>");
    html.push_str("<h1>Hi, I’m <span class=\"name\">");
    html.push_str(&escape_html(display_name));
    html.push_str("</span><br><span class=\"headline-soft\">I make ideas real.</span></h1>");
    html.push_str("<p class=\"lead\">Developer exploring software, building useful tools, and turning curious ideas into projects.</p><div class=\"hero-actions\"><a class=\"button primary\" href=\"#projects\">Explore my work <span>↓</span></a><a class=\"button secondary\" href=\"https://github.com/dontcare-dev\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub profile <span>↗</span></a></div></div>");
    html.push_str("<div class=\"profile-card glass\"><div class=\"profile-top\"><div class=\"avatar-wrap\"><img class=\"avatar\" src=\"");
    html.push_str(&escape_html(&avatar_url));
    html.push_str("\" alt=\"Discord avatar\" loading=\"eager\"><span class=\"status-dot ");
    html.push_str(status_class);
    html.push_str("\"></span></div><div class=\"profile-name\"><span class=\"tiny-label\">DISCORD PRESENCE</span><strong>nyx.</strong><span class=\"presence-line\"><i class=\"");
    html.push_str(status_class);
    html.push_str("\"></i>");
    html.push_str(status_label);
    html.push_str("</span></div><span class=\"live-chip\"><span class=\"pulse\"></span> Lanyard</span></div>");
    if let Some(spotify) = data.and_then(|value| value.get("spotify")).filter(|_| data.and_then(|value| value.get("listening_to_spotify")).and_then(Value::as_bool) == Some(true)) {
        let song = spotify.get("song").and_then(Value::as_str).unwrap_or("Listening on Spotify");
        let artist = spotify.get("artist").and_then(Value::as_str).unwrap_or("");
        let art = spotify.get("album_art_url").and_then(Value::as_str).filter(|url| url.starts_with("https://")).unwrap_or("");
        html.push_str("<div class=\"spotify-row\">");
        if !art.is_empty() {
            html.push_str("<img class=\"album-art\" src=\"");
            html.push_str(&escape_html(art));
            html.push_str("\" alt=\"Album artwork\" loading=\"lazy\">");
        }
        html.push_str("<div class=\"spotify-meta\"><span class=\"tiny-label\">NOW PLAYING</span><strong>");
        html.push_str(&escape_html(song));
        html.push_str("</strong><span>");
        html.push_str(&escape_html(artist));
        html.push_str("</span></div><span class=\"spotify-mark\">♫</span></div>");
    } else {
        let activity = data
            .and_then(|value| value.get("activities"))
            .and_then(Value::as_array)
            .and_then(|activities| activities.iter().find(|activity| activity.get("type").and_then(Value::as_i64) != Some(4)));
        if let Some(activity) = activity {
            let activity_name = activity.get("name").and_then(Value::as_str).unwrap_or("Active");
            let activity_details = activity.get("details").and_then(Value::as_str).unwrap_or("Discord activity");
            html.push_str("<div class=\"activity-row\"><span class=\"activity-icon\">◌</span><div><span class=\"tiny-label\">CURRENT ACTIVITY</span><strong>");
            html.push_str(&escape_html(activity_name));
            html.push_str("</strong><span>");
            html.push_str(&escape_html(activity_details));
            html.push_str("</span></div></div>");
        } else {
            html.push_str("<div class=\"activity-row quiet\"><span class=\"activity-icon\">⌁</span><div><span class=\"tiny-label\">STATUS</span><strong>");
            html.push_str(if status == "unavailable" { "Waiting for Lanyard" } else { "Doing my own thing" });
            html.push_str("</strong><span>Presence updates when Discord is available.</span></div></div>");
        }
    }
    html.push_str("</div></section>");

    html.push_str("<section class=\"section\" id=\"about\"><div class=\"section-heading\"><span class=\"section-index\">01 / ABOUT</span><h2>Curious by default.</h2></div><div class=\"about-grid\"><p class=\"about-copy\">I enjoy figuring out how software works, experimenting with new ideas, and making tools that feel good to use. My work spans desktop apps, web projects, and small experiments.</p><div class=\"stack-card glass\"><span class=\"tiny-label\">TOOLS I WORK WITH</span><div class=\"stack\"><span>Rust</span><span>Python</span><span>JavaScript</span><span>Go</span><span>React</span><span>Kotlin</span><span>C++</span></div></div></div></section>");

    html.push_str("<section class=\"section projects-section\" id=\"projects\"><div class=\"section-heading\"><span class=\"section-index\">02 / SELECTED WORK</span><h2>Currently building.</h2><p>One project in progress, with more experiments on the way.</p></div><article class=\"project-card glass\"><div class=\"project-art\"><img src=\"");
    html.push_str(ENHANCED_ART);
    html.push_str("\" alt=\"Enhanced project artwork encoded in the page\" loading=\"lazy\"><span class=\"project-status\"><i></i> In development</span></div><div class=\"project-info\"><div class=\"project-meta"><span>DESKTOP APP</span><span>·</span><span>DEVELOPER TOOLS</span></div><h3>Enhanced</h3><p>A developer workspace bringing AI conversations, coding tools, and everyday utilities into one focused desktop app.</p><div class=\"project-tags\"><span>Rust</span><span>Electron</span><span>AI</span><span>Developer tooling</span></div><div class=\"project-foot\"><span class=\"work-note\"><i class=\"pulse\"></i> Actively working on it</span><a href=\"https://github.com/dontcare-dev\" target=\"_blank\" rel=\"noopener noreferrer\">More on GitHub <span>↗</span></a></div></div></article></section>");

    html.push_str("<section class=\"section contact-section\" id=\"contact\"><div class=\"contact-card glass\"><div><span class=\"section-index\">03 / CONTACT</span><h2>Have a cool idea?</h2><p>Find me around the internet or check out what I’m building.</p></div><div class=\"contact-links\"><a href=\"https://github.com/dontcare-dev\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub <span>↗</span></a><a href=\"https://discord.com/users/");
    html.push_str(DISCORD_ID);
    html.push_str("\" target=\"_blank\" rel=\"noopener noreferrer\">Discord <span>↗</span></a><a href=\"https://instagram.com/nyxcxcxcx\" target=\"_blank\" rel=\"noopener noreferrer\">Instagram <span>↗</span></a></div></div></section>");
    html.push_str("<footer class=\"footer\"><span>© 2026 nyx.</span><span>Made with Rust <span class=\"footer-dot\">·</span> Presence powered by <a href=\"https://github.com/Phineas/lanyard\" target=\"_blank\" rel=\"noopener noreferrer\">Lanyard</a></span></footer></main>");
    html.push_str(HTML_END);

    Ok(Response::builder()
        .status(StatusCode::OK)
        .header("Content-Type", "text/html; charset=utf-8")
        .header("Cache-Control", "public, max-age=30, stale-while-revalidate=120")
        .header("X-Content-Type-Options", "nosniff")
        .header("Referrer-Policy", "strict-origin-when-cross-origin")
        .body(Body::Text(html))?)
}

async fn fetch_presence() -> Value {
    let endpoint = format!("https://api.lanyard.rest/v1/users/{}", DISCORD_ID);
    match Client::builder()
        .timeout(std::time::Duration::from_secs(3))
        .build()
    {
        Ok(client) => match client.get(endpoint).header("User-Agent", "nyxcxcxcx-portfolio/1.0").send().await {
            Ok(response) if response.status().is_success() => response.json::<Value>().await.unwrap_or_else(|_| json!({"success": false})),
            _ => json!({"success": false}),
        },
        Err(_) => json!({"success": false}),
    }
}

fn avatar_url(user: Option<&Value>) -> Option<String> {
    let user = user?;
    let id = user.get("id").and_then(Value::as_str).unwrap_or(DISCORD_ID);
    let avatar = user.get("avatar").and_then(Value::as_str)?;
    if avatar.is_empty() || !avatar.chars().all(|ch| ch.is_ascii_alphanumeric() || ch == '_') {
        return None;
    }
    let extension = if avatar.starts_with("a_") { "gif" } else { "png" };
    Some(format!("https://cdn.discordapp.com/avatars/{}/{}/{}.{}?size=256", id, avatar, "avatar", extension)
        .replace("/avatar.", "."))
}

fn escape_html(input: &str) -> String {
    let mut escaped = String::with_capacity(input.len());
    for ch in input.chars() {
        match ch {
            '&' => escaped.push_str("&amp;"),
            '<' => escaped.push_str("&lt;"),
            '>' => escaped.push_str("&gt;"),
            '"' => escaped.push_str("&quot;"),
            '\'' => escaped.push_str("&#39;"),
            _ => escaped.push(ch),
        }
    }
    escaped
}

const HTML_HEAD: &str = r#"<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="theme-color" content="#08090d">
<meta name="description" content="nyx — independent developer building software, tools, and experiments.">
<title>nyx. — Developer & Builder</title>
<style>
:root{color-scheme:dark;--bg:#08090d;--panel:rgba(18,19,25,.66);--line:rgba(255,255,255,.105);--text:#f5f5f7;--muted:#a0a0ac;--purple:#b9a0ff;--blue:#9bbcff;--green:#78e2ad;--font:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:28px}body{margin:0;min-height:100vh;background:radial-gradient(ellipse at 18% 0%,rgba(87,63,138,.18),transparent 35%),radial-gradient(ellipse at 90% 25%,rgba(38,92,134,.12),transparent 32%),var(--bg);color:var(--text);font-family:var(--font);line-height:1.55;-webkit-font-smoothing:antialiased}body:before{content:"";position:fixed;inset:0;pointer-events:none;z-index:-1;background-image:linear-gradient(rgba(255,255,255,.018) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.018) 1px,transparent 1px);background-size:48px 48px;mask-image:linear-gradient(to bottom,black,transparent 85%)}a{color:inherit;text-decoration:none}a:focus-visible{outline:2px solid var(--purple);outline-offset:4px}.page{width:min(100% - 44px,920px);margin:0 auto}.glass{background:var(--panel);border:1px solid var(--line);backdrop-filter:blur(24px) saturate(135%);-webkit-backdrop-filter:blur(24px) saturate(135%);box-shadow:0 20px 80px rgba(0,0,0,.18)}.nav{height:64px;margin-top:22px;border-radius:18px;padding:0 17px;display:flex;align-items:center;justify-content:space-between}.wordmark{display:flex;align-items:center;gap:10px;font-weight:750;letter-spacing:-.04em}.mark{width:31px;height:31px;border:1px solid #c7b4ff55;background:linear-gradient(135deg,#b9a0ff25,#8fb8ff15);border-radius:10px;display:grid;place-items:center;color:#d7caff;font-size:14px}.muted{color:#777784;margin:0 4px}.nav-links{display:flex;gap:26px;color:#a9a9b5;font-size:13px}.nav-links a:hover,.footer a:hover{color:white}.nav-cta{display:flex;align-items:center;gap:10px;padding:8px 12px;border:1px solid var(--line);border-radius:11px;font-size:12px;font-weight:650;background:#ffffff05}.nav-cta span,.button span,.contact-links span,.project-foot a span{color:var(--purple)}.hero{padding:90px 0 54px;display:grid;grid-template-columns:1.1fr .9fr;gap:35px;align-items:center}.hero-copy{animation:rise .65s ease both}.eyebrow{display:inline-flex;align-items:center;gap:8px;color:#c7c3d3;border:1px solid var(--line);background:#ffffff04;border-radius:999px;padding:7px 11px;font-size:10px;font-weight:700;letter-spacing:.075em;text-transform:uppercase}.pulse{width:6px;height:6px;border-radius:50%;background:var(--green);box-shadow:0 0 12px #78e2ad88;display:inline-block}.eyebrow-sep{color:#575765}h1{font-size:clamp(42px,6.5vw,66px);line-height:1.06;letter-spacing:-.065em;margin:23px 0 18px;font-weight:760}.name{color:#e7e0ff}.headline-soft{color:#777783}.lead{font-size:15px;color:#aaaab6;max-width:430px;line-height:1.8}.hero-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:25px}.button{padding:11px 14px;border-radius:12px;font-size:12px;font-weight:700;display:inline-flex;gap:15px;align-items:center;transition:transform .2s,border-color .2s}.button:hover,.nav-cta:hover{transform:translateY(-2px)}.primary{background:#eee9ff;color:#16131f;border:1px solid #eee9ff}.primary span{color:#6f54bf}.secondary{border:1px solid var(--line);background:#ffffff04}.profile-card{border-radius:20px;padding:20px;animation:rise .7s .08s ease both}.profile-top{display:flex;align-items:center;gap:13px}.avatar-wrap{width:54px;height:54px;position:relative;flex:none}.avatar{width:100%;height:100%;border-radius:17px;object-fit:cover;border:1px solid #ffffff22;background:#1a1a22}.status-dot{position:absolute;right:-3px;bottom:-3px;width:15px;height:15px;border-radius:50%;border:3px solid #14151c;background:#7a7a86}.status-dot.online,.presence-line i.online{background:#78e2ad}.status-dot.idle,.presence-line i.idle{background:#f0bd68}.status-dot.dnd,.presence-line i.dnd{background:#f17883}.profile-name{display:flex;flex-direction:column;min-width:0}.tiny-label{font-size:9px;color:#777783;letter-spacing:.12em;font-weight:750}.profile-name strong{font-size:18px;line-height:1.3}.presence-line{display:flex;align-items:center;gap:6px;font-size:11px;color:#aaaab6;margin-top:3px}.presence-line i{width:6px;height:6px;border-radius:50%;background:#7a7a86}.live-chip{margin-left:auto;display:flex;align-items:center;gap:6px;color:#aaaab6;font-size:10px;border:1px solid var(--line);border-radius:99px;padding:5px 8px}.spotify-row,.activity-row{display:flex;align-items:center;gap:12px;border-top:1px solid var(--line);margin-top:18px;padding-top:16px}.album-art{width:42px;height:42px;border-radius:10px;object-fit:cover;background:#222}.spotify-meta,.activity-row>div{display:flex;flex-direction:column;min-width:0;flex:1}.spotify-meta strong,.activity-row strong{font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.spotify-meta>span:last-child,.activity-row>div>span:last-child{font-size:11px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.spotify-mark{font-size:23px;color:#78e2ad}.activity-icon{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;background:#ffffff07;border:1px solid var(--line);color:#c6b4ff;font-size:20px}.quiet{opacity:.8}.section{padding:48px 0}.section-heading{margin-bottom:20px}.section-index{font-size:10px;letter-spacing:.14em;color:#a99ad6;font-weight:750}.section-heading h2,.contact-card h2{font-size:clamp(28px,4vw,38px);line-height:1.15;letter-spacing:-.045em;margin:10px 0 0}.section-heading>p,.contact-card p{color:var(--muted);font-size:13px;margin:9px 0 0}.about-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:22px;align-items:stretch}.about-copy{font-size:14px;color:#b0b0bc;line-height:1.9;margin:0;max-width:520px}.stack-card{border-radius:16px;padding:18px}.stack{display:flex;flex-wrap:wrap;gap:7px;margin-top:13px}.stack span,.project-tags span{border:1px solid var(--line);background:#ffffff04;color:#c7c7d1;border-radius:999px;padding:5px 9px;font-size:10px}.projects-section{padding-top:48px}.project-card{display:grid;grid-template-columns:.92fr 1.08fr;overflow:hidden;border-radius:20px}.project-art{position:relative;min-height:255px;background:#0c0d13;overflow:hidden}.project-art>img{width:100%;height:100%;min-height:255px;position:absolute;inset:0;object-fit:cover}.project-status{position:absolute;left:14px;top:14px;display:flex;align-items:center;gap:7px;background:rgba(8,9,13,.75);border:1px solid #ffffff20;backdrop-filter:blur(12px);border-radius:99px;padding:7px 10px;font-size:10px;color:#e4e4ec}.project-status i{width:6px;height:6px;background:#e8bd72;border-radius:50%}.project-info{padding:23px;display:flex;flex-direction:column;justify-content:center}.project-meta{display:flex;gap:8px;color:#858592;font-size:9px;font-weight:750;letter-spacing:.1em}.project-info h3{font-size:27px;letter-spacing:-.04em;margin:10px 0 8px}.project-info p{font-size:12px;color:#aaaab6;line-height:1.8;margin:0}.project-tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:15px}.project-tags span{font-size:9px}.project-foot{display:flex;justify-content:space-between;align-items:center;gap:12px;border-top:1px solid var(--line);padding-top:15px;margin-top:20px}.work-note{display:flex;align-items:center;gap:7px;font-size:10px;color:#aaaab6}.project-foot a{font-size:11px;font-weight:700;white-space:nowrap}.contact-section{padding-bottom:65px}.contact-card{border-radius:20px;padding:24px;display:flex;justify-content:space-between;align-items:center;gap:24px}.contact-card h2{font-size:27px}.contact-links{display:flex;gap:8px;flex-wrap:wrap}.contact-links a{padding:9px 11px;border:1px solid var(--line);border-radius:10px;font-size:11px;background:#ffffff04;white-space:nowrap}.contact-links a:hover{border-color:#b9a0ff55}.footer{display:flex;justify-content:space-between;gap:15px;padding:22px 0 28px;border-top:1px solid var(--line);color:#777783;font-size:10px}.footer a{color:#b9a0ff}.footer-dot{padding:0 5px;color:#454550}@keyframes rise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}@media(max-width:720px){.page{width:min(100% - 28px,560px)}.hero{grid-template-columns:1fr;padding-top:66px;gap:24px}.hero-copy{max-width:530px}.profile-card{max-width:100%}.about-grid{grid-template-columns:1fr}.project-card{grid-template-columns:1fr}.project-art,.project-art>img{min-height:220px}.contact-card{align-items:flex-start;flex-direction:column}.contact-links{width:100%}.nav{margin-top:14px}.section{padding:37px 0}}@media(max-width:460px){.nav-links{display:none}.nav{height:58px}.hero{padding-top:54px}.eyebrow{font-size:9px}.profile-card{padding:15px}.live-chip{font-size:9px}.contact-card{padding:19px}.footer{flex-direction:column}.project-foot{align-items:flex-start;flex-direction:column}}@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
</style>
</head>
<body>
"#;
const HTML_END: &str = r#"
</body>
</html>
"#;
