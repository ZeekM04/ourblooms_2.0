import supabase from './supabase'

// Create a function to sign up a new user
export async function signUp(fullName, email, password) {

  // Check if the password has at least 8 characters
  if (password.length < 8) {
    return {
      error: { message: 'Password must be at least 8 characters.' }
    }
  }

  // Send the user's information to Supabase
  const { data, error } = await supabase.auth.signUp({
    email: email,
    password: password,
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

// Create a function to log in an existing user
export async function logIn(email, password) {

  // Check the user's email and password with Supabase
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password
  })

  // Return the result and any errors
  return { data, error }
}

// Create a function to reset a user's password
export async function forgotPassword(email) {

  // Send a password reset email through Supabase
  const { data, error } = await supabase.auth.resetPasswordForEmail(email)

  // Return the result and any errors
  return { data, error }
}
