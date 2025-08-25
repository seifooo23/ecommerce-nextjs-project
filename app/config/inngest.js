import { Inngest } from "inngest";
import connDB from "./db";
import User from "@/Models/User";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "quickcart-next" });

export const syncUserCreation = inngest.createFunction(
  { id: "sync-user-from-clerk" },
  { event: "clerk/user.created" },
  async ({event}) => {
    const { id, first_name, last_name, email_addresses, image_url} = event.data
    const userData = {
      _id: id,
      name: first_name + ' ' + last_name,
      email: email_addresses[0].email_address,
      imageurl: image_url,
    }
    await connDB()
    await User.create(userData)
  }
);

export const syncUserUpdation = inngest.createFunction(
  { id: "update-user-from-clerk" },
  { event: "clerk/user.created" },
  async ({event}) => {
    const { id, first_name, last_name, email_addresses, image_url} = event.data
    const userData = {
      _id: id,
      name: first_name + ' ' + last_name,
      email: email_addresses[0].email_address,
      imageurl: image_url,
    }
    await connDB()
    await User.findByIdAndUpdate(id, userData);
  }
);

export const syncUserDeletion = inngest.createFunction(
  { id: "delet-user-from-clerk" },
  { event: "clerk/user.deleted" },
  async ({event}) => {
    const {id} = event.data

    await connDB()
    await User.findByIdAndDelete(id)
  }
)