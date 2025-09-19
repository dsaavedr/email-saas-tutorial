import { db } from "@/server/db";

export const POST = async (req: Request) => {
  const { data, type } = await req.json();

  switch (type) {
    case "user.deleted":
      try {
        await db.user.delete({
          where: { id: data.id },
        });
      } catch (err) {
        console.error(err);
      }
      break;
    case "user.created":
      try {
        // Testing webhook sends no email address: this will not be empty on real users.
        const email = data.email_addresses?.[0]?.email_address || "";
        const firstName = data.first_name;
        const lastName = data.last_name;
        const imageUrl = data.image_url;
        const id = data.id;

        await db.user.create({
          data: {
            id: id,
            email,
            firstName,
            lastName,
            imageUrl,
          },
        });
      } catch (err) {
        console.error(err);
      }
    default:
      break;
  }

  return new Response("OK", { status: 200 });
};
