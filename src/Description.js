import React, { useEffect, useState } from 'react';
import Loader from './Loader';
import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
export const Description = () => {
  const [book,setBook]=useState(null);
  const[loading,setLoading]=useState(false)
  const {id} = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    async function getBookDetails(){
      try{
        let response = `https://openlibrary.org/works/${id}.json`;
        let parsedData = await fetch(response);
        let data = await parsedData.json();
        console.log(data);

        if(data){
          const {description, title,covers,subject_places, subject_times, subjects} = data;
          const newBook = {
            description: description && description.value ? description.value : (description ? description : "No description found"),
            title: title,
            cover_img:`https://covers.openlibrary.org/b/id/${covers[0]}-L.jpg`,
            subject_places: subject_places ? subject_places.join(", ") : "No subject places found",
            subject_times : subject_times ? subject_times.join(", ") : "No subject times found",
            subjects: subjects ? subjects.join(", ") : "No subjects found"
          };
          setBook(newBook);
        } else {
          setBook(null);
        }
        setLoading(false);
      } catch(error){
        console.log(error);
        setLoading(false);
      }
    }
    getBookDetails();
  }, []);
  if(loading) return <Loader />;

  return (
    <section className='book-details'>
      <div className='container'>
      <button type='button' className='flex flex-c back-btn' onClick={() => navigate("/books")}>
          <span className='fs-18 fw-6'>Go Back</span>
        </button>
        <div className='book-details-content grid'>
          <h2>Book details:</h2>
        <div className='book-details-img text-center mt-4'>
            <img src = {book?.cover_img} alt = "cover img" />
          </div>
          <div className='book-details-info'>
            <div className='book-details-item title text-center mt-5'>
              <span className='fs-24'><h3>Title:</h3>{book?.title}</span>
            </div>
            <div className='book-details-item description text-center mt-3'>
              <span className='fs-24'> <h3>Description:</h3>{book?.description}</span>
            </div>
            <div className='book-details-item text-center mt-3'>
              <span className='fs-24'><h3>Subject Places:</h3> </span>
              <span className='text-italic'>{book?.subject_places}</span>
            </div>
            <div className='book-details-item text-center mt-3'>
              <span className='fs-24'><h3>Subject Times:</h3> </span>
              <span className='text-italic'>{book?.subject_times}</span>
            </div>
            <div className='book-details-item text-center mt-3'>
              <span className='fs-24'><h3>Subjects:</h3> </span>
              <span>{book?.subjects}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Description;