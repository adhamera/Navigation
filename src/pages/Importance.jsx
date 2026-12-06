import React from 'react';

// renders the content for the Importance page
const Importance = () => {
  return (
    <div className="container mt-4">
      <h3 className="mb-4">Importance</h3>

      <div className="row mt-2">
        <div className="col-md-7 px-3">
          <img
            src="/importance.jpg"
            alt="Importance of Raspberry Pi"
            className="img-fluid w-100"
          />
        </div>

        <div className="col-md-5 px-3">
          <p>
            The Raspberry Pi is important because it makes computing and
            programming more accessible and affordable. It provides students,
            hobbyists and developers with an opportunity to learn coding,
            experiment with electronics and build projects. Its small size and
            low cost make it useful for education, innovation and a variety of
            real-world applications.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Importance;
