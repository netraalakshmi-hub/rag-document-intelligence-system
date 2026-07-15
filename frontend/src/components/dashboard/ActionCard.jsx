import React from "react";

const ActionCard = ({
    title,
    description,
    buttonText,
    buttonClass,
    onClick
}) => {

    return (

        <div className="dashboard-card">

            <h2>{title}</h2>

            <p
                style={{
                    color:"#64748b",
                    marginBottom:"25px"
                }}
            >
                {description}
            </p>

            <button
                className={buttonClass}
                onClick={onClick}
            >
                {buttonText}
            </button>

        </div>

    );

};

export default ActionCard;