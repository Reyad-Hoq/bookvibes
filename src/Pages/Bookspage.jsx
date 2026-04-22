import React, { useContext } from 'react';
import { BookContext } from '../Context/BookContext';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ListedWishList from '../Components/ListedBooks/ListedWishList';
import ListedReadList from '../Components/ListedBooks/ListedReadList';
const Bookspage = () => {
  const { storedBooks, wishList } = useContext(BookContext)
  console.log(storedBooks, wishList)
  return (
    <div className="w-9/12 mx-auto">
      <br />

      <Tabs>
        <TabList>
          <Tab>Read List</Tab>
          <Tab>Wish List</Tab>
        </TabList>

        <TabPanel>
          <ListedReadList />
        </TabPanel>
        <TabPanel>
          <ListedWishList />
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default Bookspage;