import React from 'react';
// renders the content for the Inventor page
const Inventor = () => {
  return (
    <div className="container mt-4">
      <h3 className="mb-4">Inventor</h3>

      <div className="row mt-2">
        <div className="col-md-7 px-3">
          <img
            src="/inventor.jpg"
            alt="Eben Upton"
            className="img-fluid w-100"
          />
        </div>

        <div className="col-md-5 px-3">
          <p>
            Eben Upton is a British computer scientist and the creator of the
            Raspberry Pi. He helped develop the small, affordable computer to
            make programming and computer science more accessible to students
            and people interested in learning about technology. His work helped
            bring affordable computing education to people around the world.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Inventor;
