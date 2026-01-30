import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import './Home.css';
import { Container, Row, Col, Button, Nav, Table, Tabs, Tab } from 'react-bootstrap';


function Home() {




    return (
        <>
            <Container fluid style={{ backgroundColor: '#00329D' }}>
                <Container>
                    <Row className="align-items-center justify-content-between">
                        <Col xs={12} className="logo_reportes">
                            <p className="text-white fw-bold" style={{ textAlign: 'center', fontSize: '32px' }} >Reportes PLM</p>
                        </Col>
                    </Row>
                </Container>
            </Container>

            <Container className="pt-5">
                <div className="d-block colorUno fw-normal">
                    <p className="backgroundTres fw-bold pt-3 pb-3" style={{ textAlign: 'center' }}>
                        Ingresa a la herramienta para registrar datos y generar reportes de dos maneras disponibles:
                    </p>
                </div>
            </Container>



            <Container>
                <Tabs
                    defaultActiveKey="banner"
                    id="reportes-tabs"
                    className="mb-3"
                    fill
                >
                    <Tab eventKey="banner" title="Banner">
                        <div className="table-responsive">
                            <Table hover className="align-middle">
                                <thead className="bg-light">
                                    <tr>
                                        <th className="border-0 text-secondary">ID</th>
                                        <th className="border-0 text-secondary">Nombre</th>
                                        <th className="border-0 text-secondary">Cliente</th>
                                        <th className="border-0 text-secondary">Repositorio</th>
                                        <th className="border-0 text-secondary">Subida</th>
                                        <th className="border-0 text-secondary">Tipo de banner</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[1, 2, 3, 4, 5, 6].map((item) => (
                                        <tr key={item}>
                                            <td>KX9301</td>
                                            <td className="fw-bold">Sanfer trosin</td>
                                            <td>Sanfer</td>
                                            <td>Diseño01</td>
                                            <td>01/11/23</td>
                                            <td>Banner-ipa</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </div>
                    </Tab>
                    <Tab eventKey="mailing" title="Mailing">
                        <div className="table-responsive">
                            <Table hover className="align-middle">
                                <thead className="bg-light">
                                    <tr>
                                        <th className="border-0 text-secondary">ID</th>
                                        <th className="border-0 text-secondary">Nombre</th>
                                        <th className="border-0 text-secondary">Cliente</th>
                                        <th className="border-0 text-secondary">Repositorio</th>
                                        <th className="border-0 text-secondary">Subida</th>
                                        <th className="border-0 text-secondary">Tipo de banner</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[1, 2, 3, 4, 5, 6].map((item) => (
                                        <tr key={item}>
                                            <td>KX9301</td>
                                            <td className="fw-bold">Sanfer trosin</td>
                                            <td>Sanfer</td>
                                            <td>Diseño01</td>
                                            <td>01/11/23</td>
                                            <td>Banner-ipa</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </div>
                    </Tab>
                </Tabs>
            </Container>

            <Container fluid style={{ backgroundColor: '#F0F7FF' }}>
                <Container className="mt-5 pt-5 pb-5 text-center">
                    <p className="d-block d-md-none">
                        <span className="fw-bold">Importante:</span> Este sistema es de uso interno.<br />
                        Asegúrate de ingresar información correcta y actualizada, ya que los reportes se generan automáticamente con los datos proporcionados.
                    </p>

                    <p className="d-none d-md-block">
                        <span className="fw-bold">Importante:</span> Este sistema es de uso interno.<br />
                        Asegúrate de ingresar información correcta y actualizada, ya que los reportes se generan automáticamente con los datos proporcionados.
                    </p>
                </Container>
            </Container>

        </>
    );
}

export default Home;