import { Link } from "react-router-dom";

const SocialShareV1 = () => {
    return (
        <>
            {/* <li>
                <Link to="https://www.facebook.com" target='_blank'>
                    <i className="fab fa-facebook" />
                </Link>
            </li> */}
            <li>
                <Link to="https://www.linkedin.com/in/shalini834" target='_blank'>
                    <i className="fab fa-linkedin-in" />
                </Link>
            </li>
            <li>
                <Link to="https://github.com/Shaliniumapathi" target='_blank'>
                    <i className="fab fa-github" />
                </Link>
            </li>
        </>
    );
};

export default SocialShareV1;