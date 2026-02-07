import { Link } from "react-router-dom";
import logo from "/assets/img/shalini.png"
import ScrollMenu from "../header/ScrollMenu";
import useSidebarMenu from "../../hooks/useSidebarMenu";

const FooterV1 = () => {
const { closeMenu } = useSidebarMenu();
    return (
        <>
            <footer className="default-padding bg-cover" style={{ backgroundImage: 'url(assets/img/shape/1.jpg)' }}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 offset-lg-2">
                            <div className="footer-items text-center" >
                                <Link to="/" className="footer-logot"><img src={logo} alt="Image Not Found" /></Link>
                               <div  className="nav navbar-nav navbar-right"> 
                                 <ScrollMenu closeMenu={closeMenu} />
                                </div>
                                <p>Copyright  &copy; {(new Date().getFullYear())}  All Rights Reserved</p>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default FooterV1;