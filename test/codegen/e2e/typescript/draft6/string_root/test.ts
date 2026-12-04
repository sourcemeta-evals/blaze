import { Document } from "./expected";

// Valid: the document says an instance is a string
const text: Document = "text";

// Invalid: a number is not a string
// @ts-expect-error
const number: Document = 1;

// Valid: a string is what the document says an instance is and all it says,
// so what it generates stands where a string stands and a string stands
// where it does
declare const value: Document;
declare const plain: string;
const widened: string = value;
const narrowed: Document = plain;
