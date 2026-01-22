import React from "react";
import Fifthsec from "../components/Fifthsec";
import Container from "../components/Container";

const Tenthsec = () => {
  return (
    <Container>
      <Fifthsec
        name={"Achievements"}
        bgcolour={"bg-[#053b5b]"}
        // desc={
        //   "We're honored to be recognized by industry leaders for our creativity and innovation."
        // }
        desc={
          "Being high-performing web design and development services, we not only enhance the sales of your existing products but also introduce new products to maximise profits. We integrate our web development services into a customized and strategic approach. That ensures that our website is stable, fast and user-friendly. Our services are highly responsive and conversion-focused."
        }
      />
    </Container>
  );
};

export default Tenthsec;
