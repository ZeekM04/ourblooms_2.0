
// Import Supabase from the supabase.js file
import supabase from './supabase'

// Create a function to sign up a new user
export async function signUp(fullName, email, password) {

  // Check if the password has at least 8 characters
  if (password.length < 8) {
    return {
      // Display an error if the password is too short
      error: { message: 'Password must be at least 8 characters.' }
    }
  }

  // Send the user's information to Supabase
  const { data, error } = await supabase.auth.signUp({

    // Save the user's email
    email: email,

    // Save the user's password
    password: password,

    // Save additional user information
    options: {
      data: {
        // Save the user's full name
        full_name: fullName
      }
    }
  })

  // Return the result and any errors
  return { data, error }
}
