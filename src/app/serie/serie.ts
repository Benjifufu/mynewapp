export class Serie {
  id!: number;
  name!: string;
  channel!: string;
  seasons!: number;
  description!: string;
  poster!: string;
  webpage!: string;

public constructor(name: string, channel: string, seasons: number, description: string, poster: string, webpage: string) {
  this.name = name;
  this.channel = channel;
  this.seasons = seasons;
  this.description = description;
  this.poster = poster;
  this.webpage = webpage;
}
}