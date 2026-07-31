import React from 'react'

export default  function XyzLogo(props) {
    return(  
          <svg
        width="48px"
        height="48px"
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
        data-aut-id="icon"
        color={props.color ? props.color :''}
        className
        fillRule="evenodd"
      >
         {/* Background circles */}
      <circle cx="60" cy="100" r="40" fill="#FFA500" /> {/* Orange for X */}
      <circle cx="100" cy="100" r="40" fill="#800080" /> {/* Purple for Y */}
      <circle cx="140" cy="100" r="40" fill="#008000" /> {/* Green for Z */}

      {/* Letters */}
      <text
        x="45"
        y="110"
        fontSize="40"
        fontWeight="bold"
        fill={props.color ? props.color : "white"}
      >
        X
         </text>
      <text
        x="90"
        y="110"
        fontSize="40"
        fontWeight="bold"
        fill={props.color ? props.color : "white"}
      >
        Y
      </text>
      <text
        x="135"
        y="110"
        fontSize="40"
        fontWeight="bold"
        fill={props.color ? props.color : "white"}
      >
        Z
      </text>
      </svg>)
}