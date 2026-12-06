# nyx. — Portfolio

Personal portfolio rendered by a Rust Vercel Function. The page fetches Discord presence from Lanyard on request and includes an embedded base64 SVG artwork for the Enhanced project card.

## Deployment

Connect this repository to Vercel. The project uses the official Rust Functions runtime, with `api/site.rs` serving the page and `vercel.json` rewriting the root path to the Rust handler.

## Local development

Install the Rust toolchain, then run:

```sh
cargo run --bin site
```

The handler expects the Vercel Functions request bridge when run as a deployment. For local preview, deploy a preview build or use the Vercel CLI.

## Lanyard

Presence is read from the public Lanyard endpoint for the configured Discord user ID. If Lanyard is unavailable or the user is not monitored, the page shows a graceful unavailable state.
