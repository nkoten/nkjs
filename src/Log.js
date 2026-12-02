

const 
   Log = props => console.log(
      `== [ ${ !props.label ? "Log" : props.label } ] \n==-==-==-==-==-==-==-==-==\n`,
      props.data,
      `\n==-==-==-==-==-==-==-==-==\n`
   )
;

module.exports = Log;

/**
 * Log( { label: "", data: any } );
 */
