import { Link } from 'react-scroll';

const PromoV1 = () => {
    return (
        <>
            <div className="promot-box-area default-padding">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-8 offset-xl-2">
                            <div className="promo-box-items text-center">
                                <h2>{`Hello👋i'm available for freelance work`}</h2>
                                <h4>For quick response: <a href="https://www.linkedin.com/in/shalini834" target="_blank"
                            ><i className="fab fa-linkedin" /> Chat
                                    now</a></h4>
                                <div className="button mt-40">
                                    <Link className="btn-style-regular" to="contact"><span>Hire Me Now </span> <i className="fas fa-arrow-right" /></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default PromoV1;