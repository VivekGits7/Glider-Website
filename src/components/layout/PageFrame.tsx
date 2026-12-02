import './frame.css';

// Blueprint frame: grid gutters and column edge lines behind the page
export function PageFrame() {
  return (
    <div aria-hidden="true" className="frame pointer-events-none absolute inset-0 -z-10 max-lg:hidden">
      <i className="frame-gutter frame-gutter-l" />
      <i className="frame-gutter frame-gutter-r" />
      <i className="frame-line frame-line-l" />
      <i className="frame-line frame-line-r" />
    </div>
  );
}

// Hatched band between pages, with nodes where it crosses the column edges
export function PageBand() {
  return (
    <div aria-hidden="true" className="frame frame-band max-lg:hidden">
      {/* Bottom corners are marked by the next section bar's crosshairs */}
      <i className="frame-node frame-node-l -top-1" />
      <i className="frame-node frame-node-r -top-1" />
    </div>
  );
}
