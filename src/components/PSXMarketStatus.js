import React from 'react';
import { Row, Col } from 'react-bootstrap';

const PSXMarketStatus = () => {
  return (
    <Row className="psx-indicator text-white small g-0 text-center">
      <Col>KSE-100: <strong>42,124 (+1.2%)</strong></Col>
      <Col>KSE-30: <strong>15,327 (-0.4%)</strong></Col>
      <Col className="d-none d-sm-block">Volume: <strong>124.5M</strong></Col>
      <Col className="d-none d-md-block">Time: <strong>3:15 PM PKT</strong></Col>
    </Row>
  );
};

export default PSXMarketStatus;