import { useEffect } from "react"
import "./UsersOnline.css"

const UsersOnline = (props) =>
{
    return(
        <div className="UsersOnline">
            <p> Users Online: {props.onlineUsers ? props.onlineUsers : 0}</p>
        </div>
    )
}

export default UsersOnline;