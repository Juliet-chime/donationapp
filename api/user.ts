import auth from '@react-native-firebase/auth';
import {
  getAuth,
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithEmailAndPassword,
  signOut,
} from '@react-native-firebase/auth';
import store from '../redux/store';
import { updateToken } from '../redux/reducers/User';

export const loginUser = async(
    {
  email,
  password,
}: {
  email: string;
  password: string;
}
) => {
try{
const response = await signInWithEmailAndPassword(getAuth(),email,password)
console.log(response,'rrrr')
 const token = await response.user.getIdToken();
    return {
      status: true,
      data: {
        displayName: response.user.displayName,
        email: response.user.email,
        token,
      },
    };
}catch(error:unknown){
console.log(error,'errrr')
        if (error instanceof Error && 'code' in error) {
 if (error.code === 'auth/wrong-password') {
      return {status: false, error: 'Please enter a correct password'};
    } else if (error.code === 'auth/user-not-found') {
      return {
        status: false,
        error:
          'The email you entered does not exist. Please create a new account.',
      };
    }
    return {status: false, error: 'Something went wrong'};
  }
        }
}

export const createUser = async ({
  fullName,
  email,
  password,
}: {
  fullName: string;
  email: string;
  password: string;
}) => {
  try {
const user = await createUserWithEmailAndPassword(
      getAuth(),
      email,
      password,
    );
await updateProfile(user.user, { displayName: fullName })
    // await user?.user?.updateProfile({ displayName: fullName });
    // console.log(user);
    // console.log('User account created & signed in!');
    return user
  } catch (error: unknown) {
    if (error instanceof Error && 'code' in error) {
      const firebaseError = error as any;
      if (firebaseError.code === 'auth/email-already-in-use') {
  return {error: 'The email you entered is already in use.'};
      } 
      else if (firebaseError.code === 'auth/invalid-email') {
        return {error: 'Please enter a valid email address.'};
      }
      else if(firebaseError.code === 'auth/weak-password'){

    return {error: 'Please enter a strong password.'};
      }
    }
    // console.log(error);
    // return {error};
  }
};

export const checkToken = async () => {
  try {
    let response = await auth()?.currentUser?.getIdToken(true);
    console.log(response,'We are updating token for you');
    store.dispatch(updateToken(response));
    return response;
  } catch (error) {
    return error;
  }
};

export const logOut = async () => {
  await signOut(getAuth());
};

// createUserWithEmailAndPassword(getAuth(), 'jane.doe@example.com', 'SuperSecretPassword!')
//   .then(() => {
//     console.log('User account created & signed in!');
//   })
//   .catch(error => {
//     if (error.code === 'auth/email-already-in-use') {
//       console.log('That email address is already in use!');
//     }

//     if (error.code === 'auth/invalid-email') {
//       console.log('That email address is invalid!');
//     }

//     console.error(error);
//   });

// export const createUser = async ({fullName, email, password}:{fullName:string; email:string; password:string}) => {
//   try {
//     const user = await auth().createUserWithEmailAndPassword(email, password);
//     await user.user.updateProfile({displayName: fullName});
//     console.log(user);
//     return user;
//   } catch (error: unknown) {
//     if (error instanceof Error && 'code' in error) {
//       const firebaseError = error as any;
//       if (firebaseError.code === 'auth/email-already-in-use') {
//         console.log('That email address is already in use!');
//       } else if (firebaseError.code === 'auth/invalid-email') {
//         console.log('That email address is invalid');
//       }
//     }
//     console.log(error);
//     return error;
//   }
// };
