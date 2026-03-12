import "next-auth";

declare module "next-auth" {
  interface User {
    id?: string;
    role?: string;
    status?: string;
  }

  interface Session {
    user: {
      id?: string;
      email?: string | null;
      name?: string | null;
      image?: string | null;
      role?: string;
      status?: string;
    };
  }
}
