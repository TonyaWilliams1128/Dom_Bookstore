import { useState, useEffect } from "react";
import Footer from "./components/Footer";
import BookList from "./components/BookList";
import SearchBar from "./components/SearchBar";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

function App() {
  const [bookList, setBookList] = useState([]);
  // isLoading and isError should go under bookList state
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState("");
  // setting searchtitle to item of searchTitle from localStorage if it exists, if not we have a fallback value of hi
  const [searchTitle, setSearchTitle] = useState(localStorage.getItem("searchTitle") || "hi");
  const filteredBooks = bookList.filter((book) => book.title.toLowerCase().includes(searchTitle.toLowerCase()) || book.author.toLowerCase().includes(searchTitle.toLowerCase()));

  useEffect(() => {
    // this function updates the searchTitle value in local storage everytime the searchTitle variable is updated in the application
    localStorage.setItem("searchTitle", searchTitle);
  }, [searchTitle]); // by adding searchTitle in the dependency array everytime the searchTitle variable gets changed we call the useEffect function

  useEffect(() => {
    async function getBooks(){ // async function to get books from the bookstore API
      try {
        // put this at the beginning of function to track the isLoading state throughout the function
        setIsLoading(true);
        // using axios to send HTTP GET request to the endpoint and storing it in response variable
        const response = await axios.get("https://bookstore-api-six.vercel.app/api/books");
        // using setBookList function to update bookList to response.data from API
        setBookList(response.data);
        // using toast.success to let the UI know this request was successful
        toast.success("Success fetching books");
        setIsLoading(false);
      } catch (error) {
        setIsLoading(false);
        // if an error occurs then set isError to the error.message
        setIsError(error.message);
        // using toast.error to let the UI know if the request was a failure
        toast.error("Error fetching books");
      }
    }

    // we need to call getBooks() after we define it in our function
    getBooks();
  }, []);
  return (
    <section>
      <ToastContainer />
      {isError && <p>{isError}</p>}
      <SearchBar searchTitle={searchTitle} setSearchTitle={setSearchTitle} />
      {isLoading ? (
        <p>Loading Spinner....</p>
      ): (
        <BookList list={filteredBooks} />
      )}
      
      <Footer />
    </section>
  )
}

export default App
