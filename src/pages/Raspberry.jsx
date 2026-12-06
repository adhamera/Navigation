import React from 'react';

// renders the content for the Raspberry Pi page
const Raspberry = () => {
  return (
    <div className="container mt-4">
      <h3 className="mb-3">Raspberry Pi</h3>

      <div className="row mt-3">
        <div className="col-md-7">
          <img
            src="/raspberry.jpg"
            alt="Raspberry Pi"
            className="img-fluid w-100"
          />
        </div>

        <div className="col-md-5">
          <p>
          The Raspberry Pi is a small, affordable computer built on a single circuit board. It can be used for everyday computer tasks but is also popular for learning programming, building robots and creating different technology projects. Its small size and low cost make it a useful tool for learning about computers and experimenting with technology.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Raspberry;