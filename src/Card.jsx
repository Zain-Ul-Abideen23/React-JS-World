import profilePic from "./assets/Dp.jpg"

function Card(){
    return(
        <div className="card">
            <img className="card-img" src={profilePic} alt="Profile Picture"></img>
            <h2 className="title">Zain Ul Abideen</h2>
            <p className="text ">I'm a coding enthusiastic, and really to explore Web Dev</p>
        </div>
    );
}
export default Card