import "./Card.css";
import { Star } from "lucide-react";

const Card = ({ logoImg, dir, bgImg, type, genere, desc,castImg1, castImg2, castImg3, castImg4, castImg5 }) => {
  return (
    <>
      <div className="card w-64 h-80">
        <div className="cardImg">
          <img src={bgImg} alt="" />
        </div>
        <div className="cardDetails">
          <img src={logoImg} alt="" />
          <p>Directed by {dir}</p>

          <div className="ratings">
            <Star className="star" fill="yellow" color="yellow" strokeWidth="2" />
            <Star className="star" fill="yellow" color="yellow" strokeWidth="2" />
            <Star className="star" fill="yellow" color="yellow" strokeWidth="2" />
            <Star className="star" fill="yellow" color="yellow" strokeWidth="2" />
            <Star className="star" fill="transparent" color="yellow" strokeWidth="2" />
            <p>4/5</p>
          </div>
          <div className="movieTags">
            <div className="typeTag">{type}</div>
            <div className="genereTag">{genere}</div>
          </div>
          <div className="movieDesc">{desc}</div>
          <div className="movieCast">
            <h3>Cast</h3>
            <div className="movieCastImg">
              <img src={castImg1} className="object-cover" alt="" />
              <img src={castImg2} className="object-cover" alt="" />
              <img src={castImg3} className="object-cover" alt="" />
              <img src={castImg4} className="object-cover" alt="" />
              <img src={castImg5} className="object-cover" alt="" /> 
            </div>
          </div>
        </div>
      </div>
    </>
  );  
};

export default Card;
