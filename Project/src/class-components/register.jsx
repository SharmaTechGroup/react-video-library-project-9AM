import React from "react";
import { VCard } from "../controlled-components/vcard";
import axios from "axios";
import { AdminLogin } from "../video-library-project/admin-login";
import { Login } from "../components/login/login";

export class Register extends React.Component
{
     constructor(){
        super();
        this.state = {
            msg: '',
            products: []
        }
        this.handleInsertClick = this.handleInsertClick.bind(this);
        this.handleDeleteClick = this.handleDeleteClick.bind(this);
     }

     componentDidMount(){
         axios.get(`https://fakestoreapi.com/products`)
         .then(response => {
             this.setState( { products: response.data });
         })
     }

     handleInsertClick(){
        this.setState({msg: 'Record Inserted'});
     }
     handleDeleteClick(){
        this.setState({msg: 'Record Deleted Successfully..'});
     }

     render(){
        return(
            <div className="container-fluid mt-3">
                <div>
                    <Login />
                </div>
                <VCard businessname="Brands Store" contactname="Kiran Kumar" />
                <VCard businessname="Training Center" contactname="John" />
                <button onClick={this.handleInsertClick}>Insert</button>
                <button onClick={this.handleDeleteClick}>Delete</button>
                <p>{this.state.msg}</p>
                <hr />
               <div className="d-flex flex-wrap">
                 {
                    this.state.products.map(product => 
                        <div key={product.id}>
                            <VCard businessname={product.title} contactname={product.price} />
                        </div>
                    )
                }
               </div>
            </div>
        )
     }
}