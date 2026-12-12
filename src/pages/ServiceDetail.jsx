import React from "react";
import { Link } from "react-router-dom";
import UiIcon from "../components/UiIcon";
import { SERVICES } from "../data/mockData";

const ServiceDetail = ({ serviceKey }) => {
  const service = SERVICES[serviceKey] || SERVICES.household;

  return (
    <div className="service-detail-page">
      <Link className="b l service-detail-back" to="/services">
        <UiIcon name="arrowLeft" size={16} />
        Back to services
      </Link>
      <div className="service-detail-heading">
        <span className="tag">Moving service</span>
        <h1>{service.title}</h1>
        <p className="mu">{service.description}</p>
      </div>
      <section className="c w service-detail-card" aria-label={`${service.title} details`}>
        <div className="ic service-detail-icon">
          <UiIcon name={service.icon} size={26} />
        </div>
        <h2>What this service includes</h2>
        <ul className="service-detail-features">
          {service.features.map((feat) => (
            <li key={feat}>
              <UiIcon name="check" size={16} />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
        <p className="mu">
          Every move is different. Share your route and requirements to plan
          the right service for your belongings.
        </p>
        <Link className="b o" to="/quote">
          Request a quote
        </Link>
      </section>
    </div>
  );
};

export default ServiceDetail;
