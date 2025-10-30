import Gen1 from './Gen1'
import Gen2 from './Gen2'
import Gen3 from './Gen3'
import Gen4 from './Gen4'

const Generations = ({ title }) => {
    return (
        <div className='lg:flex lg:gap-x-12 font-sans'>
            <Gen1 title= {`${title} -  1`}/>
            <Gen2 title= {`${title} -  2`}/>
            <Gen3 title= {`${title} -  3`}/>
            <Gen4 title= {`${title} -  4`}/>
        </div>
    );
};

export default Generations;