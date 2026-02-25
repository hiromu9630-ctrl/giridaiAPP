"use client";
import { useState } from "react";

const LOGIC_COLORS = {
  "異物混合": "#FF6B35",
  "概念の逆転": "#9B59B6",
  "もしも": "#9B59B6",
  "属性の極端化": "#E63946",
  "共通言語の変質": "#2D9CDB",
  "出口の限定": "#27AE60",
};

function getColor(logic = "") {
  for (const [k, v] of Object.entries(LOGIC_COLORS)) {
    if (logic.includes(k)) return v;
  }
  return "#FF6B35";
}

function hexToRgb(hex) {
  return [hex.slice(1,3), hex.slice(3,5), hex.slice(5,7)].map(x => parseInt(x,16)).join(",");
}

export default function Home() {
  const [word, setWord]         = useState("");
  const [loading, setLoading]   = useState(false);
  const [loadMsg, setLoadMsg]   = useState("");
  const [error, setError]       = useState("");
  const [wordInfo, setWordInfo] = useState("");
  const [odais, setOdais]       = useState([]);
  const [openIdx, setOpenIdx]   = useState(null);

  async function generate() {
    if (!word.trim() || loading) return;
    setLoading(true);
    setError("");
    setWordInfo("");
    setOdais([]);
    setOpenIdx(null);
    setLoadMsg(`「${word}」を調査中...`);

    try {
      const res  = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ word }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "生成に失敗しました");
      setWordInfo(data.wordInfo);
      setOdais(data.odais);
    } catch (e) {
      setError("エラー: " + e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight:"100vh", background:"#0f0f1a", fontFamily:"'Hiragino Kaku Gothic ProN','Noto Sans JP',sans-serif", color:"#fff", padding:"0 0 80px" }}>
      <div style={{ position:"fixed", inset:0, pointerEvents:"none",
        background:"radial-gradient(ellipse at 15% 50%,rgba(255,107,53,.13) 0%,transparent 55%),radial-gradient(ellipse at 85% 20%,rgba(123,47,190,.13) 0%,transparent 55%)" }} />

      <div style={{ maxWidth:680, margin:"0 auto", padding:"44px 20px", position:"relative" }}>

        {/* Header */}
        <div style={{ textAlign:"center", marginBottom:48 }}>
          <div style={{ display:"inline-block", background:"linear-gradient(135deg,#FF6B35,#E63946)", borderRadius:4, padding:"4px 14px", fontSize:10, fontWeight:700, letterSpacing:".2em", color:"#fff", marginBottom:16 }}>
            AI-POWERED
          </div>
          <h1 style={{ fontSize:"clamp(38px,9vw,66px)", fontWeight:900, lineHeight:1.05, letterSpacing:"-.02em", margin:0 }}>
            大喜利
            <span style={{ display:"block", fontSize:".55em", background:"linear-gradient(90deg,#FF6B35,#FFB347)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", letterSpacing:".07em", marginTop:4 }}>
              お題ジェネレーター
            </span>
          </h1>
          <p style={{ color:"rgba(255,255,255,.42)", fontSize:13, marginTop:12, letterSpacing:".06em" }}>
            キーワードを入力するだけで、プロ級のお題を自動生成
          </p>
        </div>

        {/* Input */}
        <div style={{ background:"rgba(255,255,255,.04)", border:"1px solid rgba(255,255,255,.1)", borderRadius:20, padding:30, marginBottom:24 }}>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:".12em", color:"rgba(255,255,255,.55)", marginBottom:12 }}>
            キーワード入力
          </div>
          <div style={{ display:"flex", gap:10 }}>
            <input
              value={word}
              onChange={e => setWord(e.target.value)}
              onKeyDown={e => e.key === "Enter" && generate()}
              placeholder="例：桃太郎、コンビニ、スマホ..."
              style={{ flex:1, background:"rgba(255,255,255,.08)", border:"2px solid rgba(255,255,255,.15)", borderRadius:12, padding:"14px 18px", fontSize:16, color:"#fff", outline:"none", fontFamily:"inherit", transition:"border-color .2s" }}
              onFocus={e => e.target.style.borderColor="#FF6B35"}
              onBlur={e  => e.target.style.borderColor="rgba(255,255,255,.15)"}
            />
            <button
              onClick={generate}
              disabled={!word.trim() || loading}
              style={{ background: (!word.trim() || loading) ? "rgba(255,107,53,.3)" : "linear-gradient(135deg,#FF6B35,#E63946)", border:"none", borderRadius:12, padding:"14px 24px", fontSize:14, fontWeight:800, color:"#fff", cursor: (!word.trim() || loading) ? "not-allowed" : "pointer", fontFamily:"inherit", letterSpacing:".06em", whiteSpace:"nowrap", transition:"all .2s" }}
            >
              {loading ? "生成中..." : "お題を作る"}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div style={{ background:"rgba(230,57,70,.12)", border:"1px solid rgba(230,57,70,.35)", borderRadius:12, padding:"14px 18px", color:"#E63946", fontSize:13, marginBottom:20 }}>
            {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div style={{ textAlign:"center", padding:"44px 0" }}>
            <div style={{ width:44, height:44, border:"3px solid rgba(255,107,53,.25)", borderTopColor:"#FF6B35", borderRadius:"50%", animation:"spin .8s linear infinite", margin:"0 auto 16px" }} />
            <p style={{ color:"rgba(255,255,255,.5)", fontSize:14 }}>{loadMsg}</p>
            <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
          </div>
        )}

        {/* Word Info */}
        {wordInfo && !loading && (
          <div style={{ background:"rgba(45,156,219,.09)", border:"1px solid rgba(45,156,219,.25)", borderRadius:12, padding:"14px 18px", marginBottom:22 }}>
            <div style={{ fontSize:10, fontWeight:700, color:"#2D9CDB", letterSpacing:".18em", marginBottom:6 }}>AIの解釈</div>
            <p style={{ color:"rgba(255,255,255,.62)", fontSize:13, margin:0, lineHeight:1.75 }}>{wordInfo}</p>
          </div>
        )}

        {/* Divider */}
        {odais.length > 0 && !loading && (
          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:18 }}>
            <div style={{ flex:1, height:1, background:"rgba(255,255,255,.1)" }} />
            <span style={{ color:"rgba(255,255,255,.3)", fontSize:11, letterSpacing:".1em", whiteSpace:"nowrap" }}>3問のお題が完成しました</span>
            <div style={{ flex:1, height:1, background:"rgba(255,255,255,.1)" }} />
          </div>
        )}

        {/* Cards */}
        {!loading && odais.map((odai, i) => {
          const color  = getColor(odai.logic);
          const rgb    = hexToRgb(color);
          const isOpen = openIdx === i;
          return (
            <div key={i} onClick={() => setOpenIdx(isOpen ? null : i)}
              style={{ background: isOpen ? `rgba(${rgb},.1)` : "rgba(255,255,255,.04)", border:`2px solid ${isOpen ? color : "rgba(255,255,255,.08)"}`, borderRadius:16, padding:"24px 28px", cursor:"pointer", marginBottom:12, transition:"all .25s", position:"relative" }}
              onMouseEnter={e => { if (!isOpen) e.currentTarget.style.borderColor="rgba(255,255,255,.2)"; }}
              onMouseLeave={e => { if (!isOpen) e.currentTarget.style.borderColor="rgba(255,255,255,.08)"; }}
            >
              <div style={{ position:"absolute", top:18, right:20, width:28, height:28, borderRadius:"50%", background:`${color}22`, border:`1.5px solid ${color}66`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:800, color }}>
                {i+1}
              </div>
              <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:`${color}20`, border:`1px solid ${color}44`, borderRadius:6, padding:"3px 10px", marginBottom:14 }}>
                <div style={{ width:6, height:6, borderRadius:"50%", background:color }} />
                <span style={{ fontSize:10, fontWeight:700, color, letterSpacing:".12em" }}>{odai.logic}</span>
              </div>
              <p style={{ fontSize:"clamp(14px,2.6vw,18px)", fontWeight:700, lineHeight:1.65, margin:0, letterSpacing:".02em" }}>
                Q. {odai.text}
              </p>
              {!isOpen && <p style={{ color:"rgba(255,255,255,.22)", fontSize:10, margin:"10px 0 0" }}>タップでヒントを表示</p>}
              {isOpen && (
                <div style={{ marginTop:18, paddingTop:14, borderTop:`1px solid ${color}33` }}>
                  <div style={{ fontSize:10, fontWeight:700, color, letterSpacing:".15em", marginBottom:8 }}>ボケのヒント</div>
                  <p style={{ color:"rgba(255,255,255,.6)", fontSize:13, margin:0, lineHeight:1.75 }}>{odai.hint}</p>
                </div>
              )}
            </div>
          );
        })}

        {/* Regen */}
        {odais.length > 0 && !loading && (
          <button onClick={generate}
            style={{ width:"100%", background:"transparent", border:"2px solid rgba(255,255,255,.13)", borderRadius:12, padding:13, fontSize:13, fontWeight:700, color:"rgba(255,255,255,.38)", cursor:"pointer", fontFamily:"inherit", letterSpacing:".06em", marginTop:4, transition:"all .2s" }}
            onMouseEnter={e => { e.target.style.borderColor="rgba(255,107,53,.5)"; e.target.style.color="#FF6B35"; }}
            onMouseLeave={e => { e.target.style.borderColor="rgba(255,255,255,.13)"; e.target.style.color="rgba(255,255,255,.38)"; }}
          >
            ↺ 同じキーワードで再生成
          </button>
        )}

        <div style={{ textAlign:"center", marginTop:60, color:"rgba(255,255,255,.16)", fontSize:11, letterSpacing:".12em" }}>
          Powered by Gemini AI · Sound Labbit Technology
        </div>
      </div>
    </div>
  );
}
