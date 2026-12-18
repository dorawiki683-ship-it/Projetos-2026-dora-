//lib/db.js
import sqlite from "@prisma/orm-sqlite/runtime";

import { contractFromJson } from "@prisma/orm-sqlite/static";

import contractJson from "@/src/prisma/contract.json";


export const db = sqlite({

contract: contractFromJson(contractJson),

path: process.env.DATABASE_URL,
});