export default function DeviceMockups() {
  return (
    <div className="devices-wrapper">
      {/* Decorative dot */}
      <div className="devices-dot" />

      {/* Desktop */}
      <div className="device device-desktop">
        <div className="device-notch" />
        <div className="device-screen">
          <span className="device-label-main">Desktop View</span>
          <span className="device-label-sub">BizSync Core Dashboard</span>
        </div>
      </div>

      {/* Tablet */}
      <div className="device device-tablet">
        <div className="device-notch" />
        <div className="device-screen">
          <span className="device-label-main">Tablet View</span>
          <span className="device-label-sub">Analytics View</span>
        </div>
      </div>

      {/* Mobile */}
      <div className="device device-mobile">
        <div className="device-notch" />
        <div className="device-screen">
          <span className="device-label-main">Mobile</span>
        </div>
      </div>
    </div>
  );
}
