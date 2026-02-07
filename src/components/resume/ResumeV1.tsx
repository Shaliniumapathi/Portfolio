import ReactWOW from "react-wow";

interface DataType {
    sectionClass?: string;
}

const ResumeV1 = ({ sectionClass }: DataType) => {
    return (
        <>
            <div id="resume" className={`timeline-area ${sectionClass ? sectionClass : ""}`}>
                <div className="container">
                    <div className="time-line-style-one-box">
                        <div className="row guttex-xl">
                            <div className="col-lg-6">
                                <h2>My Expertise</h2>
                                <div className="time-style-one-items">

                                    {/* Single Item */}
                                    <ReactWOW animation="fadeInUp">
                                        <div className="timeline-style-one-item">
                                            <div className="timeline-header">
                                                <div className="left">
                                                    <h4>Web Developer</h4>
                                                    <p>
                                                        Redback IT, Vellore
                                                    </p>
                                                </div>
                                                <div className="right">
                                                    <span>2025 - Present</span>
                                                </div>
                                            </div>
                                            <div className="timeline-body">
                                                <p>
                                                    Working on client websites by updating content, managing service sections, uploading images, and improving UI. Gaining hands-on experience in React and modern frontend development.
                                                </p>
                                            </div>
                                        </div>
                                    </ReactWOW>

                                    {/* Single Item */}
                                    <ReactWOW animation="fadeInUp">
                                        <div className="timeline-style-one-item">
                                            <div className="timeline-header">
                                                <div className="left">
                                                    <h4>React Developer</h4>
                                                    <p>
                                                        Growth-Oriented
                                                    </p>
                                                </div>
                                                <div className="right">
                                                    <span>2026</span>
                                                </div>
                                            </div>
                                            <div className="timeline-body">
                                                <p>
                                                    Currently learning React to build modern, responsive, and component-based web applications. Gaining knowledge in hooks, routing, and state management.
                                                </p>
                                            </div>
                                        </div>
                                    </ReactWOW>

                                    {/* Single Item */}
                                    {/* <ReactWOW animation="fadeInUp">
                                        <div className="timeline-style-one-item">
                                            <div className="timeline-header">
                                                <div className="left">
                                                    <h4>UI Designer</h4>
                                                    <p>
                                                        House of Life, Leeds
                                                    </p>
                                                </div>
                                                <div className="right">
                                                    <span>2018 - 2023</span>
                                                </div>
                                            </div>
                                            <div className="timeline-body">
                                                <p>
                                                    The education should be very interactual. Ut tincidunt est ac dolor aliquam
                                                    sodales. Phasellus sed mauris hendrerit, laoreet sem in, lobortis mauris
                                                    hendrerit ante. sectors of the economy or areas of culture sed mauris hendrerit,
                                                    laoreet smart software.
                                                </p>
                                            </div>
                                        </div>
                                    </ReactWOW> */}

                                </div>
                            </div>

                            <div className="col-lg-6">
                                <h2>Education Background</h2>
                                <div className="time-style-one-items">

                                    {/* Single Item */}
                                    <ReactWOW animation="fadeInUp">
                                        <div className="timeline-style-one-item">
                                            <div className="timeline-header">
                                                <div className="left">
                                                    <h4>UG Degree</h4>
                                                    <p>
                                                        Thiruvlluvar University
                                                    </p>
                                                </div>
                                                <div className="right">
                                                    <span>2022 - 2025</span>
                                                </div>
                                            </div>
                                            <div className="timeline-body">
                                                <p>
                                                    Completed B.Sc Computer Science, where I developed foundational skills in programming, data structures, databases, and web technologies. This degree built my interest in software and frontend development.
                                                </p>
                                            </div>
                                        </div>
                                    </ReactWOW>

                                    {/* Single Item */}
                                    <ReactWOW animation="fadeInUp">
                                        <div className="timeline-style-one-item">
                                            <div className="timeline-header">
                                                <div className="left">
                                                    <h4>HSC</h4>
                                                    <p>
                                                        Nation Higher Secondary School, Gudiyattam
                                                    </p>
                                                </div>
                                                <div className="right">
                                                    <span>2021-2022</span>
                                                </div>
                                            </div>
                                            <div className="timeline-body">
                                                <p>
                                                    The education should be very interactual. Ut tincidunt est ac dolor aliquam
                                                    sodales. Phasellus sed mauris hendrerit, laoreet sem in, lobortis mauris
                                                    hendrerit ante. sectors of the economy or areas of culture sed mauris hendrerit,
                                                    laoreet smart software.
                                                </p>
                                            </div>
                                        </div>
                                    </ReactWOW>

                                   
                                    
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ResumeV1;