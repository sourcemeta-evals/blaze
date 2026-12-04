import { Document } from "./expected";

// Invalid: nothing satisfies a document no instance satisfies
// @ts-expect-error
const text: Document = "text";

// @ts-expect-error
const number: Document = 1;

// Valid: a document no instance satisfies generates the type nothing
// inhabits, so what it generates goes where only that type goes
declare const value: Document;
const impossible: never = value;
