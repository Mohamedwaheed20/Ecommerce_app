import { FilterQuery, PopulateOptions, Model, Document, SortOrder } from "mongoose";


interface findOptions<TDocument> {
    filter: FilterQuery<TDocument>;
    select?: string;    
    populateOptions?: PopulateOptions[];
    
}
interface findManyOptions<TDocument> {
    filter? : FilterQuery<TDocument>;
    select?: string;    
    populateOptions?: PopulateOptions[];

    limit?: number;
    skip?: number;
    sort?:{[key: string]: SortOrder};
    
}

export abstract class BaseService<TDocument extends Document> {
    constructor(private readonly model: Model<TDocument>) {}
async save(newDocument: TDocument) {
    return await newDocument.save();
}
    async findOne({
        filter,
        select="",
        populateOptions=[]
    }: findOptions<TDocument>): Promise<TDocument| null> {
        if(filter._id) {
            return this.model.findById(filter._id, select).populate(populateOptions);

        }
        return this.model.findOne(filter, select).populate(populateOptions);
    }

    async findMany({
        filter={},
        select="",
        populateOptions=[],
        limit=10,
        skip=0,
        sort,
    }: findManyOptions<TDocument>): Promise<TDocument[]> {
        let query=this.model.find(filter)
        if(populateOptions) query.populate(populateOptions)
        if(select) query.select(select)
        if(limit||skip) query.limit(limit).skip(skip)
        if(sort) query.sort(sort)
return  await query    }
    async create(document: Partial<TDocument>): Promise<TDocument> {
        return await this.model.create(document);
    }

    async deleteOne(filter: FilterQuery<TDocument>) {
        if(filter._id) {
            return await this.model.findByIdAndDelete(filter._id);
        }
        return await this.model.deleteOne(filter);
    }

    async deleteMany(filter: FilterQuery<TDocument>) {
        return await this.model.deleteMany(filter);
    }

    async updateOne({filter, update}: {filter: FilterQuery<TDocument>, update: Partial<TDocument>}) {
        if(filter._id) {
            return await this.model.findByIdAndUpdate(filter._id, update);
        }
        return await this.model.updateOne(filter, update);
    }

    async updateMany({filter, update}: {filter: FilterQuery<TDocument>, update: Partial<TDocument>}) {
        return await this.model.updateMany(filter, update);
    }

}