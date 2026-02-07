const Preloader = () => {
    return (
        <>
            <div className="preloader">
                <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
                    <path id="preloaderSvg" d="M0,1005S175,995,500,995s500,5,500,5V0H0Z" />
                </svg>
                <div className="preloader-heading">
                    <div className="load-text">
                        <span>S</span>
                        <span>h</span>
                        <span>a</span>
                        <span>l</span>
                        <span>i</span>
                        <span>n</span>
                        <span>i</span>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Preloader;