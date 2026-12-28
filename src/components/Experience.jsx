import { Power } from 'lucide-react';

function Screen({ pcOn, booting, onPower, discord }) {
  return (
    <div className={'lid-inner ' + (pcOn ? 'screen-powered' : '')}>
      {pcOn ? (
        <div className="screen-boot">
          <span className="boot-mark">n.</span>
          <span>{booting ? 'starting' : 'ready'}</span>
        </div>
      ) : (
        <div className="display-off" aria-label="Laptop display off" />
      )}
    </div>
  );
}

export default function Experience({ lidOpen, pcOn, booting, onPower, discord }) {
  return (
    <section className={'laptop-scene ' + (pcOn ? 'laptop-powered' : '')} aria-label="Laptop">
      <div className="laptop-stage">
        <div className="laptop-body">
          <div className={'laptop-lid ' + (lidOpen ? 'lid-open' : 'lid-closed')}>
            <div className="lid-shell">
              <Screen pcOn={pcOn} booting={booting} onPower={onPower} discord={discord} />
              <span className="webcam" />
            </div>
          </div>
          <div className="laptop-hinge"><span /><span /><span /></div>
          <div className="laptop-deck">
            <div className="keyboard-recess">
              <div className="key-area">
                {['1234567890-=', 'qwertyuiop[]', "asdfghjkl;'","zxcvbnm,./"].map((row, rowIndex) => (
                  <div className="key-row" key={rowIndex}>
                    {Array.from(row).map((key, index) => <span className="key" key={key + index}>{key}</span>)}
                  </div>
                ))}
                <div className="key-row bottom-row">
                  <span className="key modifier">fn</span><span className="key modifier">ctrl</span><span className="key modifier">alt</span><span className="key space-key" /><span className="key modifier">alt</span><span className="key modifier">ctrl</span><span className="key modifier">←</span><span className="key modifier">↓</span><span className="key modifier">→</span>
                </div>
              </div>
              <div className="trackpad" />
              <button className={'physical-power ' + (pcOn ? 'power-on' : '')} onClick={onPower} aria-label={pcOn ? 'Laptop powered on' : 'Power on laptop'} title={pcOn ? 'Powered on' : 'Power on'}>
                <Power size={10} />
                <span className="power-led" />
              </button>
            </div>
            <div className="deck-front-edge" />
            <div className="deck-notch" />
            <div className="rubber-foot foot-left" />
            <div className="rubber-foot foot-right" />
          </div>
        </div>
      </div>
    </section>
  );
}
