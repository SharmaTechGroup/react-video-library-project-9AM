import React from "react";

export class VCard extends React.Component 
{
      constructor(){
          super();
      }
      render(){
          return(
            <div className="card bg-warning p-2 m-2" style={{width:'300px'}}>
                <div className="row">
                    <div className="col">
                        Product Name
                    </div>
                    <div className="col">
                        <span className="fw-bold">{this.props.businessname}</span>
                    </div>
                </div>
                <hr />
                <div className="row">
                    <div className="col">
                        Price
                    </div>
                    <div className="col">
                        <span className="fw-bold">{this.props.contactname}</span>
                    </div>
                </div>
            </div>
          )
      }
}