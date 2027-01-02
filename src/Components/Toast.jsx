function Toast({message}) {
    return ( 
        <div className="toast">
            <div className="mssg">
                {message}
            </div>
        <div className="progressbar"></div>
        </div>

     );
}

export default Toast
;