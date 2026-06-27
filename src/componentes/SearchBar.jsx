function SearchBar({search, setSearch}){

    return(

        <div className="search">

            <input

                type="text"

                placeholder="Buscar personaje..."

                value={search}

                onChange={(e)=>setSearch(e.target.value)}

            />

        </div>

    )

}

export default SearchBar;