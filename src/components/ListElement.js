import "./ListElement.css";

const ListElement = (props) => 
{
    return(
        <div className="ListElement">
            {props.contents}
        </div>
    );
};

export default ListElement;