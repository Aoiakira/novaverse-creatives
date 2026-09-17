import { archive } from "./archive";

export function getNextProject(slug: string) {
    const currentIndex = archive.findIndex(
        item => item.slug === slug
    );

    if (currentIndex === -1) {
        throw new Error(`Project "${slug}" not found in archive.`);
    }

    return archive[(currentIndex + 1) % archive.length];
}

export function getProject(slug:string){

    const project = archive.find(
        item => item.slug === slug
    );

    if(!project){
        throw new Error(`Project "${slug}" not found.`);
    }

    return project;

}