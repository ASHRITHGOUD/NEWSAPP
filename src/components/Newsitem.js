import React, { Component } from "react";
export class Newsitem extends Component {
  render() {
    let { title, description, imageurl, newsurl, author, date, source } =
      this.props;
    return (
      <div className="my-3">
        <div className="card">
          <div>
          <span
            className="badge rounded-pill bg-danger"style={{position:"absolute",right:0,justifyContent:"flex-end",display:"flex"}}>
            {source}
          </span>

          </div>
          <img
            src={
              imageurl
                ? imageurl
                : "https://th.bing.com/th/id/OIP.LKPkx1-cd3koXxOrhtN7GQHaEK?w=302&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7"
            }
            className="card-img-top"
            alt="News"
          />
          <div className="card-body">
            <h5 className="card-title">{title} </h5>
            <p className="card-text">{description}</p>
            <p className="card-text">
              <small className="text-body-secondary"> By {!author ? "Unknown" : author} on{" "} {new Date(date).toGMTString()}</small>
            </p>
            <a
              href={newsurl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark"
            >
              Read More
            </a>
          </div>
        </div>
      </div>
    );
  }
}

export default Newsitem;
