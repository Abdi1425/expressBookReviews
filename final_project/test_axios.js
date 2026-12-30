const general = require('./router/general.js').general;

(async () => {
  console.log('Task 10 – All books:');
  console.log(await general.getAllBooks());

  console.log('\nTask 11 – Book by ISBN 1:');
  console.log(await general.getBookByISBN(1));

  console.log('\nTask 12 – Books by author Chinua Achebe:');
  console.log(await general.getBooksByAuthor('Chinua Achebe'));

  console.log('\nTask 13 – Books by title Things Fall Apart:');
  console.log(await general.getBooksByTitle('Things Fall Apart'));
})();