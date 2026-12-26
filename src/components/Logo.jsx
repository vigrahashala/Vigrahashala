export default function Logo({ size = 'sm', mark = true, sub = false }) {
  return (
    <span className={`logo${size === 'lg' ? ' lg' : ''}`}>
      {mark && <img src="/brand/logo-mark-240.png" alt="" width="240" height="219" />}
      <span className="logo-text">
        <span className="name">VigrahaShala</span>
        
      </span>
    </span>
  );
}
