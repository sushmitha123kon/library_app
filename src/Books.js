import {React,useEffect,useState} from 'react'
import ReactStars from 'react-stars'
import { Link } from 'react-router-dom';
export const Books = (props) => {
  const [img, setImg] = useState('');
  /* const [desc, setDesc] = useState([]); */

    const fetchImage = async () => {
        const imageUrl=`https://covers.openlibrary.org/b/id/${props.cover}-M.jpg`
      const res = await fetch(imageUrl);
      const imageBlob = await res.blob();
      const imageObjectURL = URL.createObjectURL(imageBlob);
      setImg(imageObjectURL);
    };
  
    useEffect(() => {
      fetchImage();
    },[]);
  return (
    <>
   {props.title ? (<div className="my-3">
    <div className="card" style={{width:"18.9rem",backgroundColor:"#CFC9C9"}}>
      <div style={{display:'flex',justifyContent:'flex-end',position:'absolute'}}>
      </div>
      <div className="mx-auto mt-3">
      <img src={img} alt='..' width="150" height="200"/>
      </div>
      <div className="card-body">
        <h5 className="card-title text-center"><Link to={`books/${props.id}`}>{props.title}</Link></h5>
        
      <p className="card-text text-center"><b>Author:</b> {!props.author ? "Unknown" : props.author}</p>
      <p className="card-text text-center"><b>Total Editions:</b>{props.t_editions}</p>
      <p className="card-text text-center text-muted"><b>First Publish Year:</b>{props.year}</p>
     <div className="text-center"><b>Rating:</b>
     <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
  <ReactStars
    count={5}
    size={40}
    value={props.rating}
    edit={false}
    color2={'#ffd700'}
  />
</div>
            </div> 
      </div>
    </div>
  </div>):null}
  </>
  )
}
export default Books