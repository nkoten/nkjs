

const 
   isPalindrome = str => {
      return str === str.split( "" ).reverse().join( "" )
   }
;

// isPalindrome( "arara" ); _ true
