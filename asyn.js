async function fetchUsersAndSummarize() {
 
  const url = 'https://jsonplaceholder.typicode.com/users';

  
  fetch(url)
    
    .then(response => {
      
      if (!response.ok) {
        
        throw new Error(`Network response was not ok. Status: ${response.status}`);
      }
      
      return response.json();
    })
    
    .then(usersArray => {
     

      usersArray
        
        .filter(user => {
          
          const city = user && user.address && user.address.city;
          return typeof city === 'string' && city.startsWith('C');
        })
        
        .map(user => ({
          id: user.id,
          name: user.name,
          companyName: user.company && user.company.name ? user.company.name : 'Unknown Company'
        }))
        
        .forEach(u => {
          console.log(`User ID ${u.id}: ${u.name} works at ${u.companyName}`);
        });

      
      const matched = usersArray.filter(user => user && user.address && typeof user.address.city === 'string' && user.address.city.startsWith('C'));
      if (matched.length === 0) {
        console.log('No users found who live in a city starting with "C".');
      }
    })
    
    .catch(err => {
      console.log('An error occurred while fetching or processing users:', err.message);
    });
}



async function testError() {
  const badUrl = 'https://jsonplaceholder.typicode.com/u5ers'; // typo on purpose

  fetch(badUrl)
    .then(response => {
      if (!response.ok) {
        throw new Error(`Network response was not ok. Status: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      console.log('This line should not run because URL is invalid.');
    })
    .catch(err => {
      console.log('testError caught an error as expected:', err.message);
    });
}


console.log('--- Running fetchUsersAndSummarize (successful run) ---');
fetchUsersAndSummarize();


setTimeout(() => {
  console.log('\n--- Running testError (failure demonstration) ---');
  testError();
}, 1500);