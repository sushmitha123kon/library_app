import React, { useState, useEffect } from 'react';
import Scontent from './Scontent';

const Sbooks = (props) => {
    const [title, setTitle] = useState([]);

    const contentInfo = async () => {
        const url = `https://openlibrary.org/search.json?title=${props.s_value}&limit=9&sort=rating`;
        let data = await fetch(url);
        let parsedData = await data.json();
        console.log(parsedData)
        setTitle(parsedData.docs);
    };

    useEffect(() => {
        contentInfo();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [props.s_value]);

    return (
        <>
            {title.map((element) => (
                <div className="row-md-4" key={element.key}>
{/*                     <div className="my-3">
                        <div className="card" style={{ width: "18.9rem", backgroundColor: "#CFC9C9" }}>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', position: 'absolute' }}>
                            </div>
                             <div className="mx-auto mt-3">
                                <img src={img} alt='..' width="150" height="200"/> 
                            </div> 
                            <div className="card-body">
                                <h5 className="card-title text-center">{element.title}</h5>

                                <p className="card-text text-center"><b>Author:</b> {!element.author_name ? "Unknown" : element.author_name}</p>
                                <p className="card-text text-center"><b>Total Editions:</b>{element.edition_count}</p>
                                <p className="card-text text-center text-muted"><b>First Publish Year:</b>{element.first_publish_year}</p>
                            </div>
                        </div>
                    </div> */}
                    <Scontent title={element.title} author={element.author_name} edition={element.edition_count} year={element.first_publish_year} cover={element.cover_i}/>
                </div>
            ))}
        </>
    );
};

export default Sbooks;
