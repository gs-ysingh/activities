import { useState } from "react";
import useDebounce from "../../hooks/useDebounce";
import ActivityList from "../ActivityList/ActivityList";
import SearchInput from "../SearchInput/SearchInput";

const Activities = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const debouncedSearchTerm = useDebounce(searchTerm, 300);
  
    const handleSearchChange = (e) => {
      setSearchTerm(e.target.value);
    };
  
    return (
        <div>
          <h1>Activity Search</h1>
          <SearchInput value={searchTerm} onChange={handleSearchChange} />
          <ActivityList keyword={debouncedSearchTerm} />
        </div>
    );
  }

  export default Activities;