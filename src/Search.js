import { React, useState } from 'react'
import Sbooks from "./Sbooks"

const Search = () => {
    const [searchValue, setSearchValue] = useState('');
    const [newSearchValue, setNewSearchValue] = useState('');
    const handleSubmit = (event) => {
        event.preventDefault();
        const new_searchValue = searchValue.includes(' ') ? searchValue.split(' ').join("+") : searchValue
        setNewSearchValue(new_searchValue)
        console.log(newSearchValue)
        // You can perform additional actions with the search value here
    };
    return (
        <>
            <form class="d-flex" role="search" onSubmit={handleSubmit}>
                <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search" value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)} />
                <button class="btn btn-outline-success" type="submit">Search</button>
            </form>
            <Sbooks s_value={newSearchValue}/>
        </>
    )
}
export default Search