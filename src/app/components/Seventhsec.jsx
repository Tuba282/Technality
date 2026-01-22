import React from "react";
import Fifthsec from "../components/Fifthsec";
import Container from "../components/Container";

const Seventhsec = () => {
  return (

    <Container>
    <div className="mb-12 md:mb-0">
        <Fifthsec
        name={"Our Specialities"}
        bgcolour={"bg-[#053b5b]"}
        desc={
          "We specialize in the art of transforming vision into visual identity. With expertise in branding, digital design, and creative direction, we design experiences that captivate audiences ."
        }
      />
    </div>
    </Container>
  );
};


export default Seventhsec;
