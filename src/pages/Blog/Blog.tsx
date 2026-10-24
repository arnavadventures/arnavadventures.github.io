import { PageHead } from "../../components/PageHead";

function Blog() {
  return (
    <div className="py-6 mx-2 md:px-12">
      <PageHead title="Blog" />
      <div className="flex">
        {/* <BlogCard
        title={"Conveying feelings"}
        description={
          <span>
            I realized that 
          </span>
        }
        tags={["Mood:3", "Variance:5" ]}
        lastUpdated={"Dec 5th, 2021"}
      /> */}
        {/* <BlogCard
          title={"Mood at the end of the semester"}
          description={
            <span>
              Semester was great! I was slightly less productive than my terms
              last year but I think I a met a lot of talented folks while doing
              my research. It was great to see so much dedication and enthusiasm
              from others this semseter! I think I have clearer goal in mind for
              my research focuses as well! Took a lot of nice photos (maybe I
              can create a better page for them), might have to keep track of
              all the shops I visited as well!
            </span>
          }
          tags={["Mood: 5", "Variance: 1"]}
          lastUpdated={"Dec 16th, 2021"}
        />
        <BlogCard
          title={"Mood at the end of the semester"}
          description={
            <span>
              I'm scared that I have not changed at all since undergrad, even
              though I am trying hard. <br /> Not just academic wise, but also
              as someone who can convey their thoughts and feelings sincerely. I
              struggled with this so much but it seems like I am just at a
              standstill, never becoming too satisfied or too happy. I think I
              have been working hard at this area but defenitly a lot of my
              thoughts are still very sporadic!
            </span>
          }
          tags={["Mood: 3", "Variance: 5"]}
          lastUpdated={"Dec 4th, 2021"}
        /> */}
      </div>
    </div>
  );
}

export default Blog;
