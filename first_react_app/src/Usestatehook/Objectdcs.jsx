import React from 'react';
import Child1 from './Child1';
import Child2 from './Child2';

function Parent() {

    const student = {
        name: "Hari",
        age: 21,
        course: "React JS"
    };

    return (
        <div>
            <h1>Parent Component</h1>

            <Child1 data={student} />
            <Child2 data={student} />
        </div>
    );
}

export default Parent;