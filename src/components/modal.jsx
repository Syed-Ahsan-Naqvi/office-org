import React, { useState, useEffect, useRef } from 'react';
import addVideo from "../images/add_video.mp4"
import { CgCloseO } from "react-icons/cg";

const Modal = () => {
    const [isOpen, setIsOpen] = useState(false);
    const videoRef = useRef(null);


    useEffect(() => {
        const storedModalState = localStorage.getItem('modalOpen');

        const timeout = setTimeout(() => {
            setIsOpen(true);
            localStorage.setItem('modalOpen', 'open');
        }, 300000); // 5 seconds

        if (storedModalState === 'closed') {
            setIsOpen(false);
        } else if (!storedModalState) {
            return () => clearTimeout(timeout);
        } else {
            setIsOpen(true);
        }
    }, []);


    const handleEnded = () => {
        if (videoRef.current) {
            videoRef.current.play(); // Restart the video playback when it ends
        }
    };



    const handleCloseModal = () => {
        setIsOpen(false);
        localStorage.setItem('modalOpen', 'closed');
    };

    return (
        <div>
            {isOpen && (
                <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
                    <div className=" p-4 rounded-lg relative">
                        <button onClick={handleCloseModal} className=" z-50 absolute top-20 right-3 m-2 p-2 text-white hover:text-yellow-600">
                            <span className='text-5xl' ><CgCloseO /></span>
                        </button>
                        <h2 className="text-lg font-semibold mb-4">Modal Title</h2>
                        <p>This is the modal content.</p>
                        <video className='rounded-3xl' ref={videoRef} width={900} height={800} autoPlay muted onEnded={handleEnded} >
                            <source src={addVideo} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                        <p>Hello World</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Modal;
