import { React, useEffect, useState } from "react";
import PropTypes from 'prop-types';
import Books from "./Books";

const Content = (props) => {
    const [title, setTitle] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true); // new loading state

    const contentInfo = async () => {
        setLoading(true);
        const url = `https://openlibrary.org/search.json?q=${props.category}&page=${page}&limit=9&sort=rating`;
        let data = await fetch(url);
        let parsedData = await data.json();
        console.log(parsedData)
        setTitle(parsedData.docs);
        setLoading(false);
    }

    useEffect(() => {
        contentInfo();
        setPage(1); // reset to page 1 when category changes
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [props.category]);

    const handleNextClick = async () => {
        const nextPage = page + 1;
        setLoading(true);
        const url = `https://openlibrary.org/search.json?q=${props.category}&page=${nextPage}&limit=9&sort=rating`;
        let data = await fetch(url);
        let parsedData = await data.json();
        setTitle(parsedData.docs);
        setPage(nextPage);
        setLoading(false);
    }

    const handlePrevClick = async () => {
        const prevPage = page - 1;
        setLoading(true);
        const url = `https://openlibrary.org/search.json?q=${props.category}&page=${prevPage}&limit=9&sort=rating`;
        let data = await fetch(url);
        let parsedData = await data.json();
        setTitle(parsedData.docs);
        setPage(prevPage);
        setLoading(false);
    }

    return (
        <>
            <div className="container my-3">
                <div className="row">
                    <h1>Here are your Recommendations</h1>
                    {loading ? (
                        <p>Loading...</p>
                    ) : (
                        title.map((element) => (
                            <div className="col-md-4" key={element.key}>
                                <Books
                                    title={element.title}
                                    author={element.author_name?.[0]}
                                    cover={element.cover_i}
                                    t_editions={element.edition_count}
                                    year={element.first_publish_year}
                                    rating={element.ratings_average}
                                    id={element.key.split('/').pop()}
                                />
                            </div>
                        ))
                    )}
                </div>
            </div>

            {!loading && (
                <div className="container d-flex justify-content-between">
                    <button type="button" disabled={page === 1} className="btn btn-dark" onClick={handlePrevClick}>
                        &larr; Previous
                    </button>
                    <button type="button" className="btn btn-dark" onClick={handleNextClick}>
                        Next &rarr;
                    </button>
                </div>
            )}
        </>
    );
};

Content.defaultProps = {
    category: 'crime',
    page: '1'
};

Content.propTypes = {
    category: PropTypes.string
};

export default Content;
