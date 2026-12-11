import React from "react";
import { useApp } from "../context/useApp";
import QuoteForm from "../features/quote/QuoteForm";

const Quote = () => {
  const { quote } = useApp();

  return (
    <div className="quote-page">
      <h1>{quote.sent ? "Enquiry received" : "Request a quote"}</h1>
      <QuoteForm />
    </div>
  );
};

export default Quote;
