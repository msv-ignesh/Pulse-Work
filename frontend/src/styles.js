import styled, { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }
  :root { font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; --olive:#87A96B; --bark:#5A3E2B; --amber:#D5851B; --paper:#eee9df; --surface:#e5dfd2; color:var(--bark); background:var(--paper); font-synthesis:none; text-rendering:optimizeLegibility; -webkit-font-smoothing:antialiased; }
  body { margin:0; min-width:320px; min-height:100vh; background:var(--paper); color:var(--bark); }
  button,input,textarea,select { font:inherit; }
  button { cursor:pointer; transition: background .18s ease, color .18s ease, border-color .18s ease, box-shadow .18s ease, transform .18s ease; }
  button:focus-visible, a:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible { outline:3px solid rgba(135,169,107,.5); outline-offset:2px; }
  a { color:inherit; text-decoration:none; }
  ::selection { background:#D5851B; color:#3d2a1d; }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { scroll-behavior:auto !important; animation-duration:.01ms !important; animation-iteration-count:1 !important; transition-duration:.01ms !important; }
  }
`;
export const Shell = styled.div`
  min-height: 100vh;
  background: #eee9df;
`;
export const Topbar = styled.header`
  height: 72px;
  background: rgba(238, 229, 223, 0.96);
  border-bottom: 1px solid #d6cebf;
  color: #5A3E2B;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 clamp(18px, 3vw, 42px);
  position: sticky;
  top: 0;
  z-index: 10;
  backdrop-filter: blur(14px);
  > div { color:#715943; font-size:13px; }
  > div button { border:1px solid #5A3E2B; border-radius:9px; background:#5A3E2B; color:#eee9df; padding:8px 13px; font-weight:650; }
  > div button:hover { background:#eee9df; border-color:#5A3E2B; color:#5A3E2B; }
`;
export const Brand = styled.div`
  font-size: 21px;
  font-weight: 800;
  letter-spacing: -0.5px;
  span {
    color: #D5851B;
  }
`;
export const Layout = styled.div`
  display: flex;
  min-height: calc(100vh - 72px);
  @media(max-width:560px) { flex-direction:column; }
`;
export const Sidebar = styled.aside`
  width: 246px;
  flex: 0 0 246px;
  background: #5A3E2B;
  color: #e5dfd2;
  padding: 28px 16px;
  .nav-caption { padding:0 12px 12px; color:#c2a78d; font-size:10px; font-weight:800; letter-spacing:1.5px; text-transform:uppercase; }
  @media (max-width: 800px) {
    width: 76px; flex-basis:76px; padding:20px 10px;
    .label, .nav-caption { display: none; }
  }
  @media (max-width: 560px) {
    width:auto; flex:0 0 auto; padding:9px 10px; overflow-x:auto;
    .label { display:inline; font-size:11px; }
    .nav-caption { display:none; }
  }
`;
export const Nav = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  @media (max-width:560px) { flex-direction:row; width:max-content; }
`;
export const NavItem = styled.button`
  border: 0;
  background: transparent;
  color: #e0d2c1;
  text-align: left;
  padding: 12px 13px;
  border-radius: 11px;
  display: flex;
  gap: 12px;
  align-items: center;
  width: 100%;
  font-size:14px;
  font-weight:550;
  &:hover {
    background: rgba(238,233,223,.12);
    color: #5A3E2B;
  }
  &.active {
    background: #87A96B;
    color: #34291f;
    font-weight: 700;
    box-shadow:0 4px 12px rgba(35,22,14,.2);
  }
  @media (max-width:800px) { justify-content:center; padding:13px 8px; }
  @media (max-width:560px) { width:auto; justify-content:center; padding:9px 11px; gap:7px; }
  @media (max-width:380px) { .label { display:none; } }
`;
export const UserPill = styled.div`
  display:flex; align-items:center; gap:10px;
  .avatar { width:34px; height:34px; display:grid; place-items:center; border-radius:50%; background:#87A96B; color:#34291f; font-weight:800; font-size:12px; }
  .user-name { color:#5A3E2B; font-weight:700; }
  .user-role { display:block; margin-top:2px; color:#8b765f; font-size:11px; text-transform:capitalize; }
  @media(max-width:560px) { .user-meta { display:none; } }
`;
export const Main = styled.main`
  flex: 1;
  padding: clamp(24px, 4vw, 46px);
  max-width: 1500px;
  min-width:0;
  width: 100%;
  margin: 0 auto;
  animation: page-arrive .3s ease both;
  @keyframes page-arrive { from { opacity:0; transform:translateY(5px); } to { opacity:1; transform:translateY(0); } }
  @media(max-width:560px) { padding:22px 16px 30px; }
`;
export const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
  margin-bottom: 28px;
  @media (max-width: 650px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;
export const Title = styled.h1`
  margin: 0;
  color:#5A3E2B;
  font-size: clamp(25px, 3vw, 32px);
  line-height:1.18;
  letter-spacing:-.8px;
`;
export const Muted = styled.p`
  color: #887964;
  margin: 7px 0 0;
  font-size:14px;
`;
export const Button = styled.button`
  border: 1px solid transparent;
  border-radius: 10px;
  padding: 11px 17px;
  font-weight: 700;
  background: #87A96B;
  color: #34291f;
  box-shadow:0 4px 10px rgba(90,62,43,.14);
  &:hover {
    background:#D5851B; transform:translateY(-1px); box-shadow:0 7px 16px rgba(90,62,43,.2);
  }
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
export const SecondaryButton = styled(Button)`
  color:#5A3E2B;
  background: #d9d1c3;
  box-shadow:none;
  &:hover { background:#c9bca9; box-shadow:none; }
`;
export const DangerButton = styled(Button)`
  background: #ff0000;
  color: #ffffff;
  box-shadow:none;
  &:hover { background:#7f3927; }
`;
export const Card = styled.section`
  background: #e8e2d7;
  border: 1px solid #d8cebd;
  border-radius: 16px;
  padding: 23px;
  box-shadow: 0 8px 24px rgba(90,62,43,.07);
  transition: box-shadow .2s ease, transform .2s ease, border-color .2s ease;
  h3 { color:#5A3E2B; margin:12px 0 8px; font-size:17px; }
  p { color:#75634f; line-height:1.65; }
  &:hover { border-color:#b8c89f; box-shadow:0 12px 30px rgba(90,62,43,.12); }
`;
export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 17px;
  margin-bottom: 24px;
  & > ${Card} { position:relative; overflow:hidden; }
  & > ${Card}::after { content:""; position:absolute; width:4px; inset:0 auto 0 0; background:#87A96B; }
`;
export const StatNumber = styled.div`
  color:#5A3E2B;
  font-size: 34px;
  font-weight: 800;
  margin-top: 10px;
  letter-spacing:-1px;
`;
export const Form = styled.form`
  display: grid;
  gap: 16px;
  max-width: 760px;
`;
export const Field = styled.label`
  display: grid;
  gap: 7px;
  font-weight: 700;
  color:#5A3E2B;
  font-size: 13px;
`;
export const Input = styled.input`
  border: 1px solid #d0c4b1;
  border-radius: 10px;
  padding: 12px 13px;
  color:#5A3E2B;
  background:#eee9df;
  outline: none;
  transition:border-color .18s ease, box-shadow .18s ease, background .18s ease;
  &:focus { border-color:#87A96B; background:#f3efe7; box-shadow:0 0 0 3px rgba(135,169,107,.2); }
  &:disabled { color:#8b765f; background:#ddd5c8; cursor:not-allowed; }
`;
export const Textarea = styled.textarea`
  ${Input};
  min-height: 120px;
  resize: vertical;
`;
export const Select = styled.select`
  ${Input};
`;
export const Row = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
`;
export const TaskGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
  & > section { display:flex; flex-direction:column; min-height:240px; }
  & > section > p { margin:0 0 10px; }
`;
export const Badge = styled.span`
  display: inline-block;
  padding: 5px 9px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 800;
  background: ${(p) => p.$type === "high" ? "#ead1c6" : p.$type === "medium" ? "#f0d7ad" : p.$type === "low" ? "#d4dfc6" : "#d9d1c3"};
  color: ${(p) => p.$type === "high" ? "#7f3927" : p.$type === "medium" ? "#70400b" : p.$type === "low" ? "#3e5c2c" : "#5A3E2B"};
`;
export const Empty = styled(Card)`
  text-align: center;
  color: #887964;
`;
export const LoginPage = styled.div`
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: clamp(20px, 5vw, 64px);
  overflow: hidden;
  background: radial-gradient(ellipse at 15% 15%, #87A96B 0%, transparent 42%),
    linear-gradient(135deg, #5A3E2B, #3d2a1d 55%, #4c3627);
`;
export const LoginCard = styled(Card)`
  width: min(1040px, 100%);
  min-height: 620px;
  padding: 0;
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  overflow: hidden;
  border: 1px solid rgba(213,133,27,.3);
  border-radius: 28px;
  box-shadow: 0 32px 90px rgba(0,0,0,.32);
  @media (max-width: 720px) {
    min-height: 0;
    grid-template-columns: 1fr;
  }
`;
export const LoginAside = styled.aside`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 44px;
  color: #eee9df;
  background: radial-gradient(circle at 80% 15%, rgba(213,133,27,.32), transparent 32%),
    linear-gradient(155deg, #5A3E2B, #3d2a1d 72%);
  &::after {
    content: "";
    position: absolute;
    width: 260px; height: 260px;
    right: -95px; bottom: 45px;
    border: 1px solid rgba(238,233,223,.13);
    border-radius: 50%;
    box-shadow: 0 0 0 26px rgba(238,233,223,.035), 0 0 0 54px rgba(238,233,223,.025);
  }
  @media (max-width: 720px) { padding: 26px 28px; gap: 28px; }
`;
export const LoginContent = styled.section`
  padding: clamp(32px, 6vw, 68px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: #e8e2d7;
  @media (max-width: 480px) { padding: 30px 24px; }
`;
export const AuthTabs = styled.div`
  display: flex;
  gap: 5px;
  padding: 5px;
  margin-bottom: 34px;
  border-radius: 12px;
  background: #d9d1c3;
`;
export const AuthTab = styled.button`
  flex: 1;
  border: 0;
  border-radius: 9px;
  padding: 10px 14px;
  color: ${(p) => p.$active ? "#34291f" : "#806d58"};
  background: ${(p) => p.$active ? "#87A96B" : "transparent"};
  box-shadow: ${(p) => p.$active ? "0 2px 8px rgba(90,62,43,.15)" : "none"};
  font-size: 14px;
  font-weight: 700;
  transition: color .25s ease, background .25s ease, box-shadow .25s ease;
`;
export const AuthForm = styled(Form)`
  width: 100%;
  max-width: none;
  gap: 17px;
  animation: auth-enter .32s ease both;
  @keyframes auth-enter {
    from { opacity: 0; transform: translateY(9px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
export const AuthHeading = styled.h1`
  margin: 0;
  color: #5A3E2B;
  font-size: 30px;
  letter-spacing: -1px;
`;
export const AuthSubtitle = styled.p`
  margin: 8px 0 26px;
  color: #806d58;
  font-size: 14px;
`;
export const AuthEyebrow = styled.p`
  margin: 0 0 14px;
  color: #D5851B;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
  text-transform: uppercase;
`;
export const AuthLabel = styled(Field)`
  gap: 8px;
  color: #5A3E2B;
  font-size: 13px;
  font-weight: 650;
`;
export const AuthInput = styled(Input)`
  width: 100%;
  min-height: 48px;
  padding: 12px 14px;
  border-color: #d0c4b1;
  border-radius: 10px;
  color: #5A3E2B;
  background: #eee9df;
  transition: border-color .2s ease, box-shadow .2s ease, background .2s ease;
  &:focus { border-color: #87A96B; background: #e8e2d7; box-shadow: 0 0 0 3px rgba(135,169,107,.2); }
`;
export const AuthSubmit = styled(Button)`
  width: 100%;
  min-height: 49px;
  margin-top: 5px;
  border-radius: 10px;
  color: #34291f;
  background: #87A96B;
  transition: transform .2s ease, background .2s ease, box-shadow .2s ease;
  &:hover { filter: none; background: #D5851B; box-shadow: 0 8px 18px rgba(90,62,43,.2); transform: translateY(-1px); }
`;
export const AuthFooter = styled.p`
  margin: 22px 0 0;
  color: #887964;
  text-align: center;
  font-size: 12px;
`;
export const ErrorText = styled.div`
  color: #7f3927;
  font-size: 14px;
  font-weight: 600;
  padding:10px 12px;
  border-radius:9px;
  background:#ead1c6;
  border:1px solid #d8b6a7;
`;
export const Table = styled.div`
  overflow: auto;
  background: #e8e2d7;
  border: 1px solid #d8cebd;
  border-radius: 15px;
  box-shadow:0 8px 24px rgba(90,62,43,.07);
`;
export const TableRow = styled.div`
  display: grid;
  grid-template-columns: 1.4fr 1.5fr 0.8fr 0.8fr 1.2fr;
  min-width: 760px;
  padding: 15px 18px;
  border-bottom: 1px solid #ddd4c6;
  align-items: center;
  gap:12px;
  color:#5A3E2B;
  font-size:13px;
  &:first-child { background:#d9d1c3; color:#806d58; font-size:11px; letter-spacing:.7px; text-transform:uppercase; }
  &:last-child { border-bottom:0; }
  &:not(:first-child):hover { background:#f0ebe2; }
`;
export const Small = styled.span`
  font-size: 13px;
  color: #887964;
`;
